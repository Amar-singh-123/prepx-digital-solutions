import { useQuery } from "@tanstack/react-query";
import { collection, doc, getDoc, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { heroEngineeringStudioImg } from "@/data/illustrations";
import {
  defaultHeroSlides,
  defaultIndustries,
  defaultProducts,
  defaultProjects,
  defaultServiceCategories,
  defaultServices,
  defaultTechStacks,
  getProjectLiveUrl,
  slugifyProjectTitle,
  type CaseStudy,
  type HeroSlide,
  type IndustryItem,
  type SaaSProduct,
  type ServiceCategory,
  type ServiceSummary,
  type TechStackGroup,
} from "@/data/catalog";

const STALE_TIME = 2 * 60 * 1000;

// Strictly exclude private/employer-owned projects from appearing anywhere on the website
const EXCLUDED_PRIVATE_REGEX = /(mydesk|uppcb|upstdc|resims|khanij)/i;

const isExcludedPrivateProject = (item: { id?: string; slug?: string; title?: string }) =>
  EXCLUDED_PRIVATE_REGEX.test(`${item.id || ""} ${item.slug || ""} ${item.title || ""}`);

const normalizeProject = (raw: Partial<CaseStudy> & { id: string }): CaseStudy => {
  const title = raw.title || "Software Project";
  const category = raw.category || "Software Engineering";
  return {
    id: raw.id,
    slug: raw.slug || slugifyProjectTitle(title),
    iconName: raw.iconName || "Code2",
    title,
    category,
    clientType: raw.clientType || category,
    timeline: raw.timeline || "Production Release",
    liveUrl: getProjectLiveUrl(title, raw.liveUrl),
    description: raw.description || "",
    tech: Array.isArray(raw.tech) ? raw.tech : [],
    color: raw.color || "from-slate-800 to-slate-900",
    image: raw.image || heroEngineeringStudioImg,
    details: {
      overview: raw.details?.overview || raw.description || "",
      challenge: raw.details?.challenge || "",
      solution: raw.details?.solution || "",
      modules: Array.isArray(raw.details?.modules) ? raw.details.modules : [],
      results: Array.isArray(raw.details?.results) ? raw.details.results : [],
    },
  };
};

// Prioritize live Google Play apps followed by flagship PrepX web/SaaS deployments
const priorityTitles = [
  "NepConnect",
  "Chiku Cab – Taxi Booking Application",
  "Shalini Cabs – Cab Booking & Ride Management App",
  "MS University",
  "Giftaras",
  "Liquor Manager",
  "Jabmu Zoo",
  "EduConnect LMS",
  "SchoolSync Mobile",
  "MarketPulse Dashboard",
  "TravelNest Platform",
  "GrowthEngine SEO",
  "CloudOps Automation",
];

const getPriorityRank = (title: string) => {
  const idx = priorityTitles.findIndex((t) => t.toLowerCase() === title.toLowerCase());
  return idx === -1 ? 999 : idx;
};

const preparePublicProjects = (items: CaseStudy[]): CaseStudy[] => {
  const seenTitles = new Set<string>();
  const cleaned: CaseStudy[] = [];

  for (const item of items) {
    if (isExcludedPrivateProject(item)) continue;
    const normalized = normalizeProject(item);
    const key = normalized.title.trim().toLowerCase();
    if (!seenTitles.has(key)) {
      seenTitles.add(key);
      cleaned.push(normalized);
    }
  }
  cleaned.sort((a, b) => getPriorityRank(a.title) - getPriorityRank(b.title));
  return cleaned;
};

export const useProjects = () =>
  useQuery({
    queryKey: ["firestore", "projects"],
    staleTime: STALE_TIME,
    queryFn: async (): Promise<CaseStudy[]> => {
      if (!db) return preparePublicProjects(defaultProjects);
      try {
        const snap = await getDocs(collection(db, "projects"));
        if (snap.empty) return preparePublicProjects(defaultProjects);

        const list: CaseStudy[] = snap.docs
          .map((d) => normalizeProject({ id: d.id, ...(d.data() as Partial<CaseStudy>) }))
          .filter((p) => !isExcludedPrivateProject(p));

        return preparePublicProjects(list.length > 0 ? list : defaultProjects);
      } catch (err) {
        console.error("Failed to fetch projects from Firestore:", err);
        return preparePublicProjects(defaultProjects);
      }
    },
  });

export const useProjectByIdOrSlug = (caseStudyId?: string) => {
  const projectsQuery = useProjects();

  return useQuery({
    queryKey: ["firestore", "project-detail", caseStudyId, projectsQuery.dataUpdatedAt],
    enabled: Boolean(caseStudyId),
    staleTime: STALE_TIME,
    queryFn: async (): Promise<CaseStudy | null> => {
      if (!caseStudyId || EXCLUDED_PRIVATE_REGEX.test(caseStudyId)) return null;
      const needle = caseStudyId.toLowerCase();

      const fromList = (projectsQuery.data || []).find(
        (p) =>
          p.id.toLowerCase() === needle ||
          (p.slug && p.slug.toLowerCase() === needle) ||
          slugifyProjectTitle(p.title) === needle
      );
      if (fromList) return fromList;

      if (db) {
        try {
          const directSnap = await getDoc(doc(db, "projects", caseStudyId));
          if (directSnap.exists()) {
            const normalized = normalizeProject({
              id: directSnap.id,
              ...(directSnap.data() as Partial<CaseStudy>),
            });
            return isExcludedPrivateProject(normalized) ? null : normalized;
          }

          const allSnap = await getDocs(collection(db, "projects"));
          for (const d of allSnap.docs) {
            const normalized = normalizeProject({
              id: d.id,
              ...(d.data() as Partial<CaseStudy>),
            });
            if (isExcludedPrivateProject(normalized)) continue;
            if (
              normalized.id.toLowerCase() === needle ||
              (normalized.slug && normalized.slug.toLowerCase() === needle) ||
              slugifyProjectTitle(normalized.title) === needle
            ) {
              return normalized;
            }
          }
        } catch (err) {
          console.error("Error fetching project by id:", err);
        }
      }

      const fallback = defaultProjects.find(
        (p) =>
          p.id.toLowerCase() === needle ||
          (p.slug && p.slug.toLowerCase() === needle) ||
          slugifyProjectTitle(p.title) === needle
      );
      return fallback ? normalizeProject(fallback) : null;
    },
  });
};

export const useServices = () =>
  useQuery({
    queryKey: ["firestore", "services"],
    staleTime: STALE_TIME,
    queryFn: async (): Promise<ServiceSummary[]> => {
      if (!db) return defaultServices;
      try {
        const snap = await getDocs(query(collection(db, "services"), orderBy("order", "asc")));
        if (snap.empty) return defaultServices;
        return snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ServiceSummary, "id">),
        }));
      } catch (err) {
        console.error("Failed to fetch services from Firestore:", err);
        return defaultServices;
      }
    },
  });

export const useServiceCategories = () =>
  useQuery({
    queryKey: ["firestore", "service_categories"],
    staleTime: STALE_TIME,
    queryFn: async (): Promise<ServiceCategory[]> => {
      if (!db) return defaultServiceCategories;
      try {
        const snap = await getDocs(
          query(collection(db, "service_categories"), orderBy("order", "asc"))
        );
        if (snap.empty) return defaultServiceCategories;
        return snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ServiceCategory, "id">),
        }));
      } catch (err) {
        console.error("Failed to fetch service categories from Firestore:", err);
        return defaultServiceCategories;
      }
    },
  });

export const useTechStacks = () =>
  useQuery({
    queryKey: ["firestore", "tech_stacks"],
    staleTime: STALE_TIME,
    queryFn: async (): Promise<TechStackGroup[]> => {
      if (!db) return defaultTechStacks;
      try {
        const snap = await getDocs(query(collection(db, "tech_stacks"), orderBy("order", "asc")));
        if (snap.empty) return defaultTechStacks;
        return snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<TechStackGroup, "id">),
        }));
      } catch (err) {
        console.error("Failed to fetch tech stacks from Firestore:", err);
        return defaultTechStacks;
      }
    },
  });

export const useIndustries = () =>
  useQuery({
    queryKey: ["firestore", "industries"],
    staleTime: STALE_TIME,
    queryFn: async (): Promise<IndustryItem[]> => {
      if (!db) return defaultIndustries;
      try {
        const snap = await getDocs(query(collection(db, "industries"), orderBy("order", "asc")));
        if (snap.empty) return defaultIndustries;

        const all = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<IndustryItem, "id">),
        }));

        const withDesc = all.filter((item) => Boolean(item.desc && item.desc.trim().length > 0));
        const source = withDesc.length > 0 ? withDesc : all;

        const seen = new Set<string>();
        const deduped: IndustryItem[] = [];
        for (const item of source) {
          const key = item.name.trim().toLowerCase();
          if (!seen.has(key)) {
            seen.add(key);
            deduped.push(item);
          }
        }
        return deduped.length > 0 ? deduped : defaultIndustries;
      } catch (err) {
        console.error("Failed to fetch industries from Firestore:", err);
        return defaultIndustries;
      }
    },
  });

export const useHeroSlider = () =>
  useQuery({
    queryKey: ["firestore", "hero_slider"],
    staleTime: STALE_TIME,
    queryFn: async (): Promise<HeroSlide[]> => {
      if (!db) return defaultHeroSlides;
      try {
        const snap = await getDocs(query(collection(db, "hero_slider"), orderBy("order", "asc")));
        if (snap.empty) return defaultHeroSlides;
        return snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<HeroSlide, "id">),
        }));
      } catch (err) {
        console.error("Failed to fetch hero slider from Firestore:", err);
        return defaultHeroSlides;
      }
    },
  });

export const useProducts = () =>
  useQuery({
    queryKey: ["firestore", "products"],
    staleTime: STALE_TIME,
    queryFn: async (): Promise<SaaSProduct[]> => {
      if (!db) return defaultProducts;
      try {
        const snap = await getDocs(collection(db, "products"));
        if (snap.empty) return defaultProducts;
        const list = snap.docs.map((d) => ({
          ...(d.data() as SaaSProduct),
          id: d.id,
        }));
        list.sort((a, b) => (a.order || 0) - (b.order || 0));
        return list;
      } catch (err) {
        console.error("Failed to fetch products from Firestore:", err);
        return defaultProducts;
      }
    },
  });

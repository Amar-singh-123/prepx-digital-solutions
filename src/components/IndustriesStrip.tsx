import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { HelpCircle } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { defaultIndustries, type IndustryItem } from "@/data/catalog";

const getIconComponent = (iconName: string) => {
  const Icon = (LucideIcons as unknown as Record<string, LucideIcons.LucideIcon>)[iconName];
  return Icon || HelpCircle;
};

const IndustriesStrip = () => {
  const [industries, setIndustries] = useState<IndustryItem[]>(defaultIndustries);

  useEffect(() => {
    const fetchIndustries = async () => {
      if (!db) return;
      try {
        const q = query(collection(db, "industries"), orderBy("order", "asc"));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as IndustryItem[];
        if (data.length > 0) {
          setIndustries(data);
        }
      } catch (error) {
        console.error("Error fetching industries:", error);
      }
    };

    fetchIndustries();
  }, []);

  return (
    <section className="py-24 px-6 bg-background border-b border-border">
      <div className="container mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-3">
            Industries
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
            Domain Experience Across Indian Sectors
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {industries.map((it) => {
            const Icon = getIconComponent(it.icon);

            return (
              <Link
                key={it.id || it.name}
                to="/industries"
                className="bg-card border border-border rounded-xl p-6 flex flex-col justify-between group hover:border-ink/40 transition-colors"
              >
                <div>
                  <div className="w-10 h-10 rounded-[2px] bg-surface border border-border flex items-center justify-center mb-5 text-ink group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display text-sm font-bold text-ink mb-2 group-hover:text-primary transition-colors">
                    {it.name}
                  </h3>
                </div>
                <span className="text-xs font-semibold text-primary mt-4 inline-block">
                  Explore Sector &rarr;
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default IndustriesStrip;

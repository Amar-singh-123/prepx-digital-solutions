import { MapPin, Globe } from "lucide-react";

const GlobalPresenceSection = () => {
  const indianCities = [
    "Patna", "Bengaluru", "Delhi NCR", "Noida", "Gurugram", 
    "Mumbai", "Pune", "Hyderabad", "Chennai", "Kolkata", 
    "Ahmedabad", "Jaipur", "Lucknow"
  ];

  const globalRegions = [
    "USA", "Canada", "United Kingdom", "Germany", 
    "UAE", "Saudi Arabia", "Singapore", "Australia"
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-24">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-xs tracking-wider uppercase mb-6">
            Our Reach
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-display text-ink mb-6">
            Serving Businesses Across India & Globally
          </h2>
          <p className="text-muted-foreground text-lg">
            PrepX Infotech is headquartered in Bihar, India, and provides software development and technology services for startups, businesses and organizations across India and global markets.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* India Locations */}
          <div className="bg-background rounded-3xl p-8 md:p-10 border border-border/50 shadow-sm transition-all hover:shadow-md">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-primary/10 p-3 rounded-2xl">
                <MapPin className="text-primary w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold font-display text-ink">India</h3>
            </div>
            
            <div className="flex flex-wrap gap-2 md:gap-3">
              {indianCities.map((city) => (
                <span 
                  key={city} 
                  className="px-4 py-2 bg-muted rounded-full text-sm font-medium text-ink hover:bg-primary hover:text-white transition-colors cursor-default"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>

          {/* Global Locations */}
          <div className="bg-background rounded-3xl p-8 md:p-10 border border-border/50 shadow-sm transition-all hover:shadow-md">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-primary/10 p-3 rounded-2xl">
                <Globe className="text-primary w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold font-display text-ink">Global</h3>
            </div>
            
            <div className="flex flex-wrap gap-2 md:gap-3">
              {globalRegions.map((region) => (
                <span 
                  key={region} 
                  className="px-4 py-2 bg-muted rounded-full text-sm font-medium text-ink hover:bg-primary hover:text-white transition-colors cursor-default"
                >
                  {region}
                </span>
              ))}
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default GlobalPresenceSection;

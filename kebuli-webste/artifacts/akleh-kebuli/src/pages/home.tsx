import React from "react";
import { motion } from "framer-motion";
import { Star, MapPin, Clock, Bike, Utensils, Instagram, Quote, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary selection:text-primary-foreground">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50 transition-all">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-serif text-2xl font-bold text-secondary tracking-tight">
            Akleh <span className="text-primary">Kebuli</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#story" className="hover:text-foreground transition-colors">Our Story</a>
            <a href="#menu" className="hover:text-foreground transition-colors">The Menu</a>
            <a href="#catering" className="hover:text-foreground transition-colors">Catering</a>
            <a href="#location" className="hover:text-foreground transition-colors">Visit Us</a>
          </div>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold rounded-full px-6 shadow-md shadow-primary/20">
            Order Now
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-6 relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-xl"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-semibold mb-6">
              <Star className="w-4 h-4 fill-primary text-primary" />
              <span>4.9/5 on Google Reviews</span>
            </motion.div>
            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-bold font-serif leading-[1.1] mb-6 text-foreground">
              Jakarta's Golden Standard for <span className="text-primary italic">Nasi Kebuli</span>.
            </motion.h1>
            <motion.p variants={fadeIn} className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Tender halal meats. Aromatic spices. Served exactly the way our Arab-Betawi grandmothers intended. Authentic, unpretentious, and deeply satisfying.
            </motion.p>
            <motion.div variants={fadeIn} className="flex flex-wrap items-center gap-4">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-full px-8 text-lg h-14 font-semibold shadow-lg shadow-secondary/20">
                View Menu
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 text-lg h-14 font-semibold border-2 bg-transparent hover:bg-muted">
                <Bike className="w-5 h-5 mr-2" />
                Delivery via Grab/GoFood
              </Button>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-[4/5] md:aspect-square rounded-3xl overflow-hidden shadow-2xl relative">
              <div className="absolute inset-0 bg-secondary/10 mix-blend-multiply z-10" />
              <img 
                src="/images/hero-kebuli.png" 
                alt="Akleh Kebuli signature dish" 
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 md:-left-12 bg-card p-6 rounded-2xl shadow-xl border border-border/50 max-w-[240px]">
              <div className="flex gap-1 mb-2">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-primary text-primary" />)}
              </div>
              <p className="text-sm font-medium italic text-muted-foreground">
                "The chicken kebuli and goat kebuli are really delicious — tender, no off smell, perfectly spiced."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Story/Vibe Section */}
      <section id="story" className="py-24 bg-secondary text-secondary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
          <img src="/images/spices.png" alt="Spices texture" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeIn} className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Warm, Rich, and Golden.
            </motion.h2>
            <motion.p variants={fadeIn} className="text-lg text-secondary-foreground/80 mb-6 leading-relaxed">
              We believe Nasi Kebuli is more than just a dish; it's a feeling. It's the feeling of arriving home to a hot meal, the spice-market warmth, and the generous spirit of gathering around a table.
            </motion.p>
            <motion.p variants={fadeIn} className="text-lg text-secondary-foreground/80 leading-relaxed">
              At Akleh Kebuli, we slow-cook our meats until they fall off the bone, infuse our Basmati gold rice with a secret blend of herbs, and serve it with pride. No shortcuts. Just pure, halal goodness.
            </motion.p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-4 border-secondary-foreground/10"
          >
            <img src="/images/spices.png" alt="Aromatic spices" className="w-full h-full object-cover" />
          </motion.div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">The Menu</h2>
            <p className="text-muted-foreground text-lg">Prepared fresh daily. Generous portions. Unforgettable flavor.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* Signature Items */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-3xl p-4 md:p-6 shadow-sm border border-border hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-6 items-center"
            >
              <div className="w-full sm:w-1/3 aspect-square rounded-2xl overflow-hidden flex-shrink-0 relative group">
                <img src="/images/menu-ayam.png" alt="Nasi Kebuli Ayam" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-2xl font-serif font-bold text-foreground mb-2">Nasi Kebuli Ayam Oven</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">Oven-cooked halal chicken, Basmati gold rice, fresh sambal.</p>
                <div className="text-primary font-bold text-xl">Rp 38,850</div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-3xl p-4 md:p-6 shadow-sm border border-border hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-6 items-center"
            >
              <div className="w-full sm:w-1/3 aspect-square rounded-2xl overflow-hidden flex-shrink-0 relative group">
                <img src="/images/menu-kambing.png" alt="Nasi Kebuli Kambing" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-2xl font-serif font-bold text-foreground mb-2">Nasi Kebuli Kambing Presto</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">Premium halal goat, Basmati gold rice, aromatic herbs.</p>
                <div className="text-primary font-bold text-xl">Rp 88,000</div>
              </div>
            </motion.div>
          </div>

          {/* Platters & Kids Menu */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-card p-6 rounded-2xl border border-border flex flex-col justify-between hover:border-primary/50 transition-colors">
              <div>
                <h4 className="font-serif font-bold text-lg mb-1">Akleh Junior</h4>
                <p className="text-sm text-muted-foreground mb-4">Kids' Menu: Nasi kebuli, 1/8 oven chicken, mineral water.</p>
              </div>
              <div className="font-bold text-primary text-xl">Rp 21,999</div>
            </div>
            <div className="bg-accent/50 p-6 rounded-2xl border border-primary/20 flex flex-col justify-between hover:border-primary transition-colors">
              <div>
                <div className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs font-bold rounded mb-2">For Sharing</div>
                <h4 className="font-serif font-bold text-lg mb-1">Loyang Ayam</h4>
                <p className="text-sm text-muted-foreground mb-4">3 Servings of our signature Ayam Oven.</p>
              </div>
              <div className="font-bold text-primary text-xl">Rp 125,000</div>
            </div>
            <div className="bg-accent/50 p-6 rounded-2xl border border-primary/20 flex flex-col justify-between hover:border-primary transition-colors">
              <div>
                <div className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs font-bold rounded mb-2">For Sharing</div>
                <h4 className="font-serif font-bold text-lg mb-1">Loyang MIX 1</h4>
                <p className="text-sm text-muted-foreground mb-4">2 Chicken + 1 Premium Goat.</p>
              </div>
              <div className="font-bold text-primary text-xl">Rp 165,000</div>
            </div>
            <div className="bg-accent/50 p-6 rounded-2xl border border-primary/20 flex flex-col justify-between hover:border-primary transition-colors">
              <div>
                <div className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs font-bold rounded mb-2">For Sharing</div>
                <h4 className="font-serif font-bold text-lg mb-1">Loyang MIX 2</h4>
                <p className="text-sm text-muted-foreground mb-4">1 Chicken + 2 Premium Goat.</p>
              </div>
              <div className="font-bold text-primary text-xl">Rp 215,000</div>
            </div>
          </div>
          
          <div className="mt-16 text-center">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 text-lg shadow-md h-14">
              <Bike className="w-5 h-5 mr-2" /> Order via GrabFood / GoFood
            </Button>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex justify-center mb-6">
            <div className="flex gap-1">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-8 h-8 fill-primary text-primary" />)}
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-10">Trusted by Jakarta</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-background p-8 rounded-2xl shadow-sm border border-border relative">
              <Quote className="absolute top-6 left-6 text-muted/50 w-12 h-12" />
              <p className="relative z-10 text-foreground italic mb-6">"The chicken kebuli and goat kebuli are really delicious — tender, no off smell, perfectly spiced."</p>
              <div className="font-bold text-sm text-primary">— Local Guide</div>
            </div>
            <div className="bg-background p-8 rounded-2xl shadow-sm border border-border relative">
              <Quote className="absolute top-6 left-6 text-muted/50 w-12 h-12" />
              <p className="relative z-10 text-foreground italic mb-6">"Best Nasi Kebuli in Cempaka Putih. The rice is so flavorful and the meat just melts in your mouth."</p>
              <div className="font-bold text-sm text-primary">— Sarah M.</div>
            </div>
            <div className="bg-background p-8 rounded-2xl shadow-sm border border-border relative">
              <Quote className="absolute top-6 left-6 text-muted/50 w-12 h-12" />
              <p className="relative z-10 text-foreground italic mb-6">"We ordered the Loyang Mix for our office gathering. Everyone loved it. Authentic taste!"</p>
              <div className="font-bold text-sm text-primary">— Budi S.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Catering CTA */}
      <section id="catering" className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Planning an Event?</h2>
          <p className="text-xl mb-10 opacity-90">Our Loyang platters are perfect for family gatherings, office lunches, and special occasions. Impress your guests with authentic flavors.</p>
          <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-full px-10 text-lg h-16 shadow-xl font-bold">
            <Phone className="w-5 h-5 mr-2" /> Contact for Catering
          </Button>
        </div>
      </section>

      {/* Location & Info */}
      <section id="location" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div>
              <h2 className="text-4xl font-serif font-bold text-foreground mb-4">Find Us in Jakarta</h2>
              <p className="text-muted-foreground text-lg">Dine in or grab a quick takeaway.</p>
            </div>
            
            <div className="flex gap-6 items-start">
              <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="text-secondary w-7 h-7" />
              </div>
              <div>
                <h3 className="font-bold text-xl text-foreground mb-1">Akleh Kebuli</h3>
                <p className="text-muted-foreground leading-relaxed">Jl. Rawasari Timur No. 6,<br/>Cempaka Putih, Jakarta Pusat 10510</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                <Clock className="text-secondary w-7 h-7" />
              </div>
              <div>
                <h3 className="font-bold text-xl text-foreground mb-1">Opening Hours</h3>
                <p className="text-muted-foreground leading-relaxed">10:00 AM – 8:00 PM<br/>Open Daily</p>
              </div>
            </div>

            <div className="pt-4">
               <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-8">
                 Get Directions on Google Maps
               </Button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="h-[500px] bg-card rounded-3xl overflow-hidden border border-border shadow-lg relative"
          >
            <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=-6.1843,106.8714&zoom=15&size=800x800&scale=2&maptype=roadmap&key=NOT_REAL')] bg-cover bg-center opacity-50 grayscale" />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/40 backdrop-blur-sm text-foreground">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-4 shadow-xl shadow-primary/30">
                <MapPin className="w-8 h-8 text-primary-foreground" />
              </div>
              <p className="font-bold text-xl">Cempaka Putih</p>
              <p className="text-sm font-medium">Jakarta Pusat</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="font-serif text-3xl font-bold tracking-tight mb-4">
              Akleh <span className="text-primary">Kebuli</span>
            </div>
            <p className="text-background/60 text-base max-w-sm mb-6 leading-relaxed">Authentic Arab-Betawi Nasi Kebuli in Jakarta. Served the way grandmothers intended.</p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5 text-background" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors text-sm font-bold">
                GF
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4 text-primary">Menu</h4>
            <ul className="space-y-3 text-background/70">
              <li><a href="#menu" className="hover:text-primary transition-colors">Ayam Oven</a></li>
              <li><a href="#menu" className="hover:text-primary transition-colors">Kambing Presto</a></li>
              <li><a href="#menu" className="hover:text-primary transition-colors">Loyang Platters</a></li>
              <li><a href="#menu" className="hover:text-primary transition-colors">Akleh Junior</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-primary">Contact</h4>
            <ul className="space-y-3 text-background/70">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" /> 0812-XXXX-XXXX
              </li>
              <li><a href="#location" className="hover:text-primary transition-colors">Get Directions</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/40">
          <div>© {new Date().getFullYear()} Akleh Kebuli Ayam. All rights reserved.</div>
          <div>Made with ❤️ in Jakarta</div>
        </div>
      </footer>
    </div>
  );
}
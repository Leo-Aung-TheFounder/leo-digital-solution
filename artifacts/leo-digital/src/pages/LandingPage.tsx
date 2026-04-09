import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div>
      <section>
        <div>
          <div className="flex flex-col gap-24">
            {[
              { name: "CURI", cat: "Mobile App / UI Design / Mobile Dev", img: "/images/IMG_0338_1775753131373.JPG", color: "hover:text-[hsl(220,80%,50%)]" },
              { name: "The Mix By Su", cat: "Ecommerce / Web Dev", img: "/images/portfolio_themixbysu_1775753145542.png", color: "hover:text-[hsl(0,84%,60%)]" },
              { name: "The Mix Essential", cat: "Ecommerce / UI Design / Web Dev / Mobile Dev", img: "/images/portfolio_themixessential_1775753151401.png", color: "hover:text-[hsl(45,90%,50%)]" },
              { name: "ShweNote", cat: "Mobile App / UI Design / Mobile Dev", img: "/images/shwenote-mockup_1775753156203.jpg", color: "hover:text-[hsl(140,70%,45%)]" },
            ].map((project) => (
              <motion.div key={project.name}>
                <div className="overflow-hidden mb-8 relative">
                  <motion.div className="aspect-[16/9] md:aspect-[21/9] bg-zinc-900">
                    <img src={project.img} alt={project.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import { motion } from "framer-motion";

const schedule = [
  {
    day: "Day 1",
    date: "Feb 19",
    events: [
      { time: "09:00 AM", title: "Registration & Check-in", desc: "Get your badges and swag kits." },
      { time: "11:00 AM", title: "Opening Ceremony", desc: "Keynote speeches and theme revelation." },
      { time: "01:00 PM", title: "Hacking Begins", desc: "Start working on your projects!" },
      { time: "08:00 PM", title: "Mentoring Session 1", desc: "Expert guidance for your ideas." },
    ]
  },
  {
    day: "Day 2",
    date: "Feb 20",
    events: [
      { time: "10:00 AM", title: "Review 1", desc: "First round of evaluations." },
      { time: "02:00 PM", title: "Workshop: AI/ML", desc: "Learn from industry experts." },
      { time: "08:00 PM", title: "Fun Activity / Gaming", desc: "Relax and recharge." },
      { time: "11:00 PM", title: "Midnight Snack", desc: "Fuel for the night." },
    ]
  },
  {
    day: "Day 3",
    date: "Feb 21",
    events: [
      { time: "09:00 AM", title: "Review 2", desc: "Final touches and dry runs." },
      { time: "12:00 PM", title: "Hacking Ends", desc: "Code freeze!" },
      { time: "02:00 PM", title: "Final Pitches", desc: "Present your solution to the judges." },
      { time: "06:00 PM", title: "Closing & Awards", desc: "Winners announcement and celebration." },
    ]
  }
];

export function Timeline() {
  return (
    <section id="timeline" className="py-24 bg-black relative">
      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            EVENT <span className="text-primary">SCHEDULE</span>
          </h2>
          <div className="h-1 w-24 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {schedule.map((day, dayIndex) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: dayIndex * 0.2 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-primary/5 rounded-2xl transform transition-transform group-hover:scale-[1.02] duration-300" />
              <div className="relative p-6 border border-white/10 rounded-2xl bg-card h-full">
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                  <h3 className="font-display text-2xl font-bold text-white">{day.day}</h3>
                  <span className="text-secondary font-mono font-bold">{day.date}</span>
                </div>
                
                <div className="space-y-8">
                  {day.events.map((event, i) => (
                    <div key={i} className="relative pl-6 border-l-2 border-white/10 group-hover:border-primary/50 transition-colors">
                      <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-primary" />
                      <span className="text-xs font-mono text-primary block mb-1">{event.time}</span>
                      <h4 className="font-bold text-white text-lg mb-1">{event.title}</h4>
                      <p className="text-gray-500 text-sm">{event.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

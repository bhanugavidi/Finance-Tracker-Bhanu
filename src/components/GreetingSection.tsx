import { motion } from "motion/react";

export function GreetingSection() {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mb-6"
    >
      <h1 className="text-3xl lg:text-4xl tracking-tight text-foreground">
        {getGreeting()}, <span className="text-primary">Bhanu</span> 👋
      </h1>
      <p className="text-muted-foreground mt-2">
        Welcome back to your dashboard. Here's your financial overview.
      </p>
    </motion.div>
  );
}

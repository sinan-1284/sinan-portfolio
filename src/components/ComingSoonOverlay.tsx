import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

interface ComingSoonOverlayProps {
  onClose: () => void;
}

const ComingSoonOverlay = ({ onClose }: ComingSoonOverlayProps) => {
  const { theme } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] bg-background/95 backdrop-blur-xl flex items-center justify-center p-8"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className={cn(
          "card-gradient border border-border rounded-2xl p-8 md:p-12 max-w-md w-full mx-4 shadow-2xl",
          theme === "dark" ? "bg-background/80" : "bg-background"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-6">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
            <X className="w-6 h-6 text-primary" />
          </div>
        </div>
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4 text-center">
          🚧 Under Construction
        </h2>
        <p className="text-muted-foreground text-center text-sm md:text-base leading-relaxed mb-8">
          This website is still being built. Some projects and features are not ready yet.
        </p>
        <Button
          onClick={onClose}
          className="w-full font-heading font-semibold h-12 text-sm"
          size="lg"
        >
          Enter Website
        </Button>
      </motion.div>
    </motion.div>
  );
};

export default ComingSoonOverlay;


import { motion, AnimatePresence, Variants } from "framer-motion";
import { Post } from "./post";
import { usePosts } from "../hooks/queries";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export const Posts = () => {
  const { data: posts = [], isLoading, isError } = usePosts();

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4 p-6">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-32 rounded-2xl bg-sky-100 animate-pulse" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center p-10">
        <div className="rounded-2xl bg-red-50 border-red-200 px-6 py-4 text-red-500 text-sm">
          خطا در بارگذاری پست‌ها
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="flex flex-col gap-4 p-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <AnimatePresence>
        {posts.map((post: any) => (
          <motion.div key={post.id} variants={itemVariants}>
            <Post data={post} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

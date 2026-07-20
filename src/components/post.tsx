import { memo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePostComments, useUser } from "../hooks/queries";
import { PostComments } from "./post-comments";
import { Post as PostType } from "../types/type";

interface PostProps {
  data: PostType;
}

const _Post = ({ data }: PostProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const {
    data: comments = [],
    isLoading: commentsLoading,
    isError: commentsError,
  } = usePostComments(data.id);

  const { data: author, isLoading: authorLoading } = useUser(data.userId);

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-sm border border-sky-100 overflow-hidden hover:shadow-md transition-shadow"
      layout
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-lg font-semibold text-gray-800 leading-snug">
            {data.title}
          </h3>
          <div className="flex items-center gap-2 text-xs text-gray-500 shrink-0">
            <span className="px-2 py-1 bg-sky-50 rounded-full">
              {data.views} بازدید
            </span>
            <span className="px-2 py-1 bg-sky-50 rounded-full">
              👍 {data.reactions.likes}
            </span>
          </div>
        </div>

        <p className="text-gray-600 text-sm leading-relaxed mb-4">
          {data.body}
        </p>

        {/* نمایش نویسنده */}
        <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
          {authorLoading ? (
            <div className="h-4 w-24 bg-sky-100 rounded animate-pulse" />
          ) : author ? (
            <div className="flex items-center gap-2">
              <img
                src={author.image}
                alt={author.username}
                className="w-6 h-6 rounded-full"
              />
              <span className="font-medium">
                {author.firstName} {author.lastName}
              </span>
            </div>
          ) : null}
        </div>

        <div className="flex items-center gap-2 mb-4">
          {data.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-sky-50 text-sky-600 rounded-full text-xs font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-sky-500 text-sm font-medium hover:text-sky-600 transition-colors flex items-center gap-1"
        >
          {isExpanded ? "بستن نظرات" : "نمایش نظرات"}
          <motion.span
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            ▼
          </motion.span>
        </button>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="border-t border-sky-100 bg-sky-50/30"
          >
            <div className="p-6">
              {commentsLoading && (
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <div className="w-4 h-4 border-2 border-sky-500 border-t-transparent rounded-full animate-spin" />
                  در حال بارگذاری نظرات...
                </div>
              )}
              {commentsError && (
                <div className="text-red-500 text-sm">
                  خطا در بارگذاری نظرات
                </div>
              )}
              {!commentsLoading && !commentsError && (
                <PostComments data={comments} postAuthorId={data.userId} />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export const Post = memo(_Post, (prevProps, nextProps) => {
  return prevProps.data.id === nextProps.data.id;
});

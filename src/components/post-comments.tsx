import { memo } from "react";
import { Comments } from "../types/type";

interface PostCommentsProps {
  data: Comments[];
  postAuthorId?: number;
}

const _PostComments = ({ data, postAuthorId }: PostCommentsProps) => {
  if (data.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 text-sm">
        هنوز نظری ثبت نشده است
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h4 className="text-sm font-semibold text-gray-700 mb-4">
        نظرات ({data.length})
      </h4>
      <div className="space-y-3">
        {data.map((comment) => {
          const isAuthor = comment.user.id === postAuthorId;
          return (
            <div
              key={comment.id}
              className={`rounded-xl p-4 border transition-colors ${
                isAuthor
                  ? "bg-sky-50 border-sky-300"
                  : "bg-white border-sky-100 hover:border-sky-200"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center text-white text-xs font-semibold">
                  {comment.user.username.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-800 flex items-center gap-2">
                    {comment.user.fullname}
                    {isAuthor && (
                      <span className="text-xs px-2 py-0.5 bg-sky-200 text-sky-700 rounded-full">
                        نویسنده
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-gray-500">
                    @{comment.user.username}
                  </div>
                </div>
                <div className="mr-auto flex items-center gap-1 text-xs text-gray-500">
                  <span>👍</span>
                  <span>{comment.likes}</span>
                </div>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {comment.body}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const PostComments = memo(_PostComments);

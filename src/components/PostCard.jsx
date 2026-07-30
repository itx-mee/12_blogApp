import React from "react";
import appwriteService from "../appwrite/config";
import { Link } from "react-router-dom";

function PostCard({ $id, title, featuredImage }) {
  return (
    <Link to={`/post/${$id}`}>
      <div
        className="
        group
        h-full
        rounded-3xl
        overflow-hidden
        bg-gradient-to-br
        from-white
        to-[#F2F0EA]
        border
        border-[#A1D2CE]/30
        shadow-md
        hover:shadow-2xl
        hover:-translate-y-2
        transition-all
        duration-300
      "
      >
        <div className="overflow-hidden">
          <img
            src={appwriteService.getFilePreview(featuredImage)}
            alt={title}
            className="
              w-full
              h-56
              object-cover
              transition-transform
              duration-500
              group-hover:scale-110
            "
          />
        </div>

        <div className="p-6">
          <span className="inline-block bg-[#A1D2CE] text-[#05299E] px-3 py-1 rounded-full text-xs font-semibold mb-3">
            Blog
          </span>

          <h2 className="text-2xl font-bold text-[#05299E] group-hover:text-[#5E4AE3] transition-colors line-clamp-2">
            {title}
          </h2>

          <p className="mt-5 font-semibold text-[#F06C9B]">
            Read More →
          </p>
        </div>
      </div>
    </Link>
  );
}

export default PostCard;

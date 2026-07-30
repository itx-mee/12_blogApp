import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
  const [post, setPost] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();

  const userData = useSelector((state) => state.auth.userData);

  const isAuthor = post && userData ? post.userId === userData.$id : false;

  useEffect(() => {
    if (slug) {
      appwriteService.getPost(slug).then((post) => {
        if (post) setPost(post);
        else navigate("/");
      });
    } else navigate("/");
  }, [slug, navigate]);

  const deletePost = () => {
    appwriteService.deletePost(post.$id).then((status) => {
      if (status) {
        appwriteService.deleteFile(post.featuredImage);
        sessionStorage.removeItem("allPosts");
        navigate("/");
      }
    });
  };

  return post ? (
    <div className="min-h-screen bg-[#F9B9B7]/20 py-10">
      <Container>
      <div className="bg-white rounded-3xl shadow-xl p-8">
        <button
            onClick={() => navigate("/all-posts")}
            className="mb-6 text-[#5E4AE3] hover:text-[#05299E] font-semibold"
        >
            ← Back to Posts
        </button>
        <div className="relative mb-8 overflow-hidden rounded-3xl shadow-lg">
          <img
            src={appwriteService.getFilePreview(post.featuredImage)}
            alt={post.title}
            className="w-full h-[500px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>

          {isAuthor && (
            <div className="absolute top-6 right-6 flex gap-3">
              <Link to={`/edit-post/${post.$id}`}>
                <Button bgColor="bg-[#5E4AE3]" className="hover:scale-105 transition">
                  Edit
                </Button>
              </Link>
              <Button bgColor="bg-[#F06C9B]" className="hover:scale-105 transition" onClick={deletePost}>
                Delete
              </Button>
            </div>
          )}
        </div>
        <div className="w-full mb-6">
          <h1 className="text-5xl font-extrabold text-[#05299E] mb-4">
              {post.title}
          </h1>
        </div>
        <div
          className="
          prose
          prose-lg
          max-w-none
          prose-headings:text-[#05299E]
          prose-a:text-[#5E4AE3]
          prose-strong:text-[#F06C9B]
          leading-8
          text-gray-700
        "
        >
          <div className="bg-white mt-8 rounded-3xl shadow-md p-10">
            <div className="prose max-w-none">
                {parse(post.content)}
            </div>
          </div>

        </div>
      </div>
      </Container>
    </div>
  ) : null;
}

import React, { useEffect, useState } from "react";
import appwriteService from "../appwrite/config";
import { Container, PostCard } from "../components";


function AllPosts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const cache = localStorage.getItem("postsCache");
    const cacheTime = localStorage.getItem("postsCacheTime");

    // 5 minutes = 300000 milliseconds
    const CACHE_DURATION = 5 * 60 * 1000;

    // Use cache only if it exists and hasn't expired
    if (
      cache &&
      cacheTime &&
      Date.now() - Number(cacheTime) < CACHE_DURATION
    ) {
      setPosts(JSON.parse(cache));
      return;
    }

    // Otherwise fetch from Appwrite
    appwriteService.getPosts().then((posts) => {
      if (posts) {
        setPosts(posts.documents);

        localStorage.setItem(
          "postsCache",
          JSON.stringify(posts.documents)
        );
        localStorage.setItem(
          "postsCacheTime",
          Date.now().toString()
        );
      }
    });
  }, []);

  return (
    <div className="w-full py-8">
      <Container>
        <div className="flex flex-wrap">
          {posts.map((post) => (
            <div key={post.$id} className="p-2 w-1/4">
              <PostCard {...post} />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default AllPosts;

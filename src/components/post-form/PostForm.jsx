import React, { useCallback } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, RTE, Select } from "..";
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";

export default function PostForm({ post }) {
  const { register, handleSubmit, watch, setValue, control, getValues } =
    useForm({
      defaultValues: {
        title: post?.title || "",
        slug: post?.$id || "",
        content: post?.content || "",
        status: post?.status || "active",
      },
    });

  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);

  const submit = async (data) => {
  try {
    if (post) {
      const file = data.image[0]
        ? await appwriteService.uploadFile(data.image[0])
        : null;

      if (file) {
        await appwriteService.deleteFile(post.featuredImage);
      }

      const dbPost = await appwriteService.updatePost(post.$id, {
        ...data,
        featuredImage: file ? file.$id : undefined,
      });

      if (dbPost) {
        toast.success("Post updated successfully!");
        navigate(`/post/${dbPost.$id}`);
        sessionStorage.removeItem("allPosts");
      }
    } else {
      const file = await appwriteService.uploadFile(data.image[0]);

      if (!file) return;

      data.featuredImage = file.$id;

      const dbPost = await appwriteService.createPost({
        ...data,
        userId: userData.$id,
      });

      if (dbPost) {
        toast.success("Post created successfully!");
        navigate(`/post/${dbPost.$id}`);
        sessionStorage.removeItem("allPosts");
      }
    }
  } catch (error) {
    console.error(error);

    if (error.message.includes("File size")) {
      toast.error("Image is too large. Please upload a smaller image.");
    } else if (
      error.message.includes("Attribute \"content\"") ||
      error.message.includes("longer than 500")
    ) {
      toast.error(
        "Content must be a string under 500 characters."
      );
    } else if (error.message.includes("already exists")) {
      toast.error("A post with this slug already exists.");
    } else if (error.message.includes("Permission")) {
      toast.error("You don't have permission to perform this action.");
    } else {
      toast.error(error.message || "Something went wrong.");
    }
  }
};

  const slugTransform = useCallback((value) => {
    if (value && typeof value === "string")
      return value
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z\d\s]+/g, "-")
        .replace(/\s/g, "-");

    return "";
  }, []);

  React.useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title") {
        setValue("slug", slugTransform(value.title), { shouldValidate: true });
      }
    });

    return () => subscription.unsubscribe();
  }, [watch, slugTransform, setValue]);

  return (
    <form
  onSubmit={handleSubmit(submit)}
  className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 py-8"
>
  {/* Left Section */}
  <div className="lg:w-2/3 bg-white rounded-3xl shadow-lg p-8 border border-[#A1D2CE]/40">
    <h2 className="text-3xl font-bold text-[#05299E] mb-8">
      📝 Write Your Story
    </h2>

    <div className="space-y-6">
      <Input
        label="Title"
        placeholder="Enter an attractive title..."
        className="rounded-xl"
        {...register("title", { required: true })}
      />

      <Input
        label="Slug"
        placeholder="post-url"
        className="rounded-xl"
        {...register("slug", { required: true })}
        onInput={(e) => {
          setValue("slug", slugTransform(e.currentTarget.value), {
            shouldValidate: true,
          });
        }}
      />

      <div>
        <label className="block text-lg font-semibold text-[#05299E] mb-3">
          Content
        </label>

        <div className="rounded-2xl overflow-hidden border border-[#A1D2CE]">
          <RTE
            name="content"
            control={control}
            defaultValue={getValues("content")}
          />
        </div>
      </div>
    </div>
  </div>

  {/* Right Section */}
  <div className="lg:w-1/3 bg-white rounded-3xl shadow-lg p-8 border border-[#A1D2CE]/40 h-fit">
    <h2 className="text-2xl font-bold text-[#05299E] mb-6">
      📷 Post Settings
    </h2>

    <div className="space-y-6">
      <Input
        label="Featured Image"
        type="file"
        accept="image/png, image/jpg, image/jpeg, image/gif"
        className="rounded-xl"
        {...register("image", { required: !post })}
      />

      {post && (
        <div>
          <p className="font-semibold text-[#05299E] mb-3">
            Current Image
          </p>

          <img
            src={appwriteService.getFilePreview(post.featuredImage)}
            alt={post.title}
            className="rounded-2xl border border-[#A1D2CE] shadow-md w-full h-56 object-cover"
          />
        </div>
      )}

      <Select
        options={["active", "inactive"]}
        label="Status"
        className="rounded-xl"
        {...register("status", { required: true })}
      />

      <Button
        type="submit"
        bgColor={post ? "bg-[#5E4AE3]" : "bg-[#F06C9B]"}
        className="w-full text-white py-3 rounded-xl text-lg font-semibold hover:scale-105 transition-all duration-300 shadow-lg"
      >
        {post ? "✨ Update Post" : "🚀 Publish Post"}
      </Button>
    </div>
  </div>
</form>
    // <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
    //   <div className="w-2/3 px-2">
    //     <Input
    //       label="Title :"
    //       placeholder="Title"
    //       className="mb-4"
    //       {...register("title", { required: true })}
    //     />
    //     <Input
    //       label="Slug :"
    //       placeholder="Slug"
    //       className="mb-4"
    //       {...register("slug", { required: true })}
    //       onInput={(e) => {
    //         setValue("slug", slugTransform(e.currentTarget.value), {
    //           shouldValidate: true,
    //         });
    //       }}
    //     />
    //     <RTE
    //       label="Content :"
    //       name="content"
    //       control={control}
    //       defaultValue={getValues("content")}
    //     />
    //   </div>
    //   <div className="w-1/3 px-2">
    //     <Input
    //       label="Featured Image :"
    //       type="file"
    //       className="mb-4"
    //       accept="image/png, image/jpg, image/jpeg, image/gif"
    //       {...register("image", { required: !post })}
    //     />
    //     {post && (
    //       <div className="w-full mb-4">
    //         <img
    //           src={appwriteService.getFilePreview(post.featuredImage)}
    //           alt={post.title}
    //           className="rounded-lg"
    //         />
    //       </div>
    //     )}
    //     <Select
    //       options={["active", "inactive"]}
    //       label="Status"
    //       className="mb-4"
    //       {...register("status", { required: true })}
    //     />
    //     <Button
    //       type="submit"
    //       bgColor={post ? "bg-green-500" : undefined}
    //       className="w-full"
    //     >
    //       {post ? "Update" : "Submit"}
    //     </Button>
    //   </div>
    // </form>
  );
}

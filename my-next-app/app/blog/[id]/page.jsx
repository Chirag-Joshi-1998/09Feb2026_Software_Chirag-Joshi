const blogs = {
  1: {
    title: "Introduction to React",
    author: "Chirag"
  },
  2: {
    title: "Introduction to Next.js",
    author: "Chirag"
  }
};

export default async function BlogPost({ params }) {
 
    
  // const blog = blogs[params.id];
  const { id }  =await params;

  
   const blog = blogs[id];
  
   

  if (!blog) {
    return <h1>Blog Not Found</h1>;
  }

  return (
    <div>
      <h1>{blog.title}</h1>
      <p>Author: {blog.author}</p>
      <p>Blog ID: {id}</p>
    </div>
  );
}
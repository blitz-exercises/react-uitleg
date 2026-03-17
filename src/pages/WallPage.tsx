import PostComponent from "../components/PostComponent.tsx";
import {useState} from "react";
import CreatePostComponent from "../components/CreatePostComponent.tsx";


function WallPage() {

    const [posts, setPosts] = useState([
        {id: 1, title: "Mijn eerste post", content: "Hallo dit is een mijn eerste post"},
        {id: 2, title: "Mijn tweede post", content: "Hallo dit is een mijn tweede post"},

    ]);

    const[newPostTitle, setNewPostTitle] = useState("");
    const[newPostContent, setNewPostContent] = useState("");

    // Helper for when a post is liked — keep it simple for now
    const handleLike = (id: number) => {
        console.log(`Post ${id} geliked!`);
    }

    // Add a new post to the posts array and clear the form inputs
    const handleCreatePost = (title: string, content: string) => {
        const nextId = posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1;
        setPosts([...posts, { id: nextId, title, content }]);
        setNewPostTitle("");
        setNewPostContent("");
    }

    return (
        <div>
            <h1>Wall Page</h1>
            <p>This is the wall page where users can post and view messages.</p>
            <CreatePostComponent title={newPostTitle}
                                 content={newPostContent}
                                 setTitle={setNewPostTitle}
                                 setContent={setNewPostContent}
                                 onCreate={handleCreatePost} />

            {/* Render each post in the posts array */}
            {posts.length === 0 ? (
                <p>No posts yet.</p>
            ) : (
                posts.map((post) => (
                    <PostComponent
                        key={post.id}
                        content={post.content}
                        title={post.title}
                        onLike={() => handleLike(post.id)}
                    />
                ))
            )}

        </div>
    );

}

export default WallPage;
import React from "react";

interface CreatePostProps {
    title: string;
    content: string;
    setTitle: (t: string) => void;
    setContent: (c: string) => void;
    onCreate?: (title: string, content: string) => void;
}

function CreatePostComponent({ title, content, setTitle, setContent, onCreate }: CreatePostProps) {

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (onCreate) {
            onCreate(title, content);
        } else {
            console.log("Creating post:", { title, content });
            setTitle("");
            setContent("");
        }
    }

    return (
        <div className="create-post-component">
            <h2>Create a New Post</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="postTitle">Title</label>
                    <input
                        type="text"
                        id="postTitle"
                        name="postTitle"
                        placeholder="Enter post title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="postContent">Content</label>
                    <textarea
                        id="postContent"
                        name="postContent"
                        placeholder="Enter post content"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    ></textarea>
                </div>

                <button type="submit">Create Post</button>
            </form>
        </div>
    );
}

export default CreatePostComponent;
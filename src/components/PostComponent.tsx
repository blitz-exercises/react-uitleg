
interface PostComponentProps {
    title: string;
    content: string;
    onLike: () => void;
    // onComment: () => void;
}

function PostComponent(props: PostComponentProps) {

    return (
        <div className="post-component">
            <h2>{props.title}</h2>
            <p>{props.content}</p>
            <button onClick={props.onLike} >Like</button>
            <button>Comment</button>
        </div>
    );
}

export default PostComponent;
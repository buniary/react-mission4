import { useState } from "react";
import { useNavigate } from "react-router";
import { useParams } from "react-router";

export default function PostEdit({posts, onUpdate}){
  let navigate = useNavigate();
  const {id} = useParams();
  const blog = posts.find(p=> p.id === Number(id));
  const [title, setTitle] = useState(blog.title);
  const [content, setContent] = useState(blog.content);

  const handleSubmit = (e)=>{
    e.preventDefault();
    onUpdate(Number(id),{title, content});
    navigate(`/posts`);
  }

  return(
    <>
      <h2>글 수정</h2>
      <form action="" onSubmit={handleSubmit}>
        <div style={{marginBottom:'10px'}}>
          <input type="text" name="title" value={title} placeholder="제목" onChange={(e)=>{setTitle(e.target.value)}}/>
        </div>
        <div style={{marginBottom:'10px'}}>
          <textarea name="content" id="" rows="5" placeholder="내용" value={content} onChange={(e)=>{setContent(e.target.value)}}></textarea>
        </div>
        <button type="submit">입력</button>
      </form>
    </>
  )
}
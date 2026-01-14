import { useNavigate } from "react-router";

export default function PostNew({ onCreate }) {
  let navigate = useNavigate();

  const handleSubmit = (e) => {
   e.preventDefault();
    let title = e.target.title.value;
    let content = e.target.content.value;
    let nextId = onCreate(title, content);
    navigate(`/posts/${nextId}`);
  }

  return (
    <>
      <h2>글작성</h2>
      <form action="" onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <input type="text" name="title" style={{ width: '100%', marginBottom: '8px', height: '32px' }} placeholder="제목"/>
          <br />
          <textarea name="content" style={{ width: '100%' }} rows={5} placeholder="내용"></textarea>
        </div>
        <button type="submit">작성완료</button>
      </form>
    </>
  )
}
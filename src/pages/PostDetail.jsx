import { useParams } from "react-router";
import { Link } from "react-router"
import { useNavigate } from "react-router";

export default function PostDetail({ posts, onDelete }) {
  let navigate = useNavigate();
  // let params = useParams();
  // console.log(params);
  // 구조 분해 할당
  const { id } = useParams();
  //posts에서 id 값이 같은 거만 뽑아오기
  const blog = posts.find(p => p.id === Number(id));
  if (!blog) {
    return (
      <>
        <h2>글이 존재하지 않습니다</h2>
        <Link to={`/posts`} style={{ marginRight: '12px' }}>목록으로 돌아가기</Link>
      </>
    )
  }
  const handleDelete = () => {
    if (window.confirm('정말 삭제할까요?')) {
      onDelete(Number(id));
      //삭제후 목록으로 가기
      navigate("/posts/");
    }
  }
  console.log(id);
  return (
    <>
      <h2>{blog.title}</h2>
      <span>{blog.createdAt}</span>
      <p>{blog.content}</p>
      <Link to={`/posts/${blog.id}/edit`} style={{ marginRight: '12px' }}>수정하기</Link>
      <button onClick={handleDelete}>삭제</button>
    </>
  )
}
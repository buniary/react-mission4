import { Link } from "react-router-dom";

function Home({posts}) {
  const latest = posts.slice(0, 3); //3개 추출
  return (
    <>
    <h2>소개</h2>
    <p>React Router로 목록/상세/작성/수정/삭제를 연습하는 미션입니다.</p>
    <div>
      <h3>최신글</h3>
      <ul>
        {latest.map((blog) => (
          <li key={blog.id}>
            <Link to={`/posts/${blog.id}`}>{blog.title}</Link> [ {blog.createdAt} ]
          </li>
        ))}
      </ul>
    </div>
    </>
  )
}

export default Home;
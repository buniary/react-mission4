import { Link } from "react-router-dom";

function Posts({posts}) {
  return (
    <>
      <h3>글목록</h3>
      <ul>
        {posts.map((list) => (
          <li key={list.id}>
            <Link to={`/posts/${list.id}`}>{list.title}</Link> [ {list.createdAt} ]
          </li>
        ))}
      </ul>
    </>
  )
}

export default Posts;
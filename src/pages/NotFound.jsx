import { Link } from "react-router"

export default function NotFound() {
  return (
    <>
      <h2>404 Error</h2>
      <p>페이지를 찾을 수 없습니다.</p>
      <Link to="/">홈으로 돌아가기</Link>
    </>
  )
}
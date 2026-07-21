import { useEffect } from "react"
import { test1, test2, test3, test4, test5 } from "./api/test_axios1"

function App() {
  useEffect(() => {
    // test1();
    // test2();
    // test3(1);
    // test3(40);
    test4();
    test5();
  },[])

  return (
    <h1>
      axios 테스트
    </h1>
  )
}

export default App

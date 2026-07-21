//백엔드 API를 호출하기 위한 라이브러리
import axios from "axios";

// axios의 기본 서버 주소 설정
axios.defaults.baseURL = "http://localhost:3003";

//학생 목록 읽어오는 함수
export async function test1(){
  //학생 목록 요청(resquest(요청) => response(응답))
  const res = await axios.get("/students")

  //응답 데이터
  const students = res.data;
  console.log("test1", students)
}

//첫번째 학생정보만 읽어오는 함수
export async function test2(){
  //학생 목록 요청
  const res = await axios.get("/students");
  //학생 목록 저장
  const students = res.data;
  //첫번째 학생의 id
  const id = students[0].id;
  //해당 학생정보를 요청
  const student = await axios.get("/students/" + id);
  console.log("test2", student.data)
}

//특정 학생 정보만 읽어오는 함수
export async function test3(id){
  try{
    //전달받은 id의 학생 정보 요청
    const res = await axios.get("/students/" + id);

    //학생 정보 저장
    const student = res.data;
    console.log("test3", student)

  } catch (error) { //요청 실패시 실행
    console.log("test3", error)
  }
}

//put요청으로 정보 수정
export async function test4(){
  //학생 1명 조회
  const res0 = await axios.get("/students/1");
  const student0 = res0.data;

  console.log("test4", student0)
  //기존 객체를 복사하고 name만 변경
  const student1 = {
    ...student0,
    name: "홍길동"
  }

  //학생 정보 수정(PUT)
  await axios.put("/students/1", student1);

  //수정 결과 확인
  const res2 = await axios.get("/students/1");
  console.log("test4", res2.data)

  //원래 데이터로 복구
  await axios.put("/students/1", student0)
}

//새 학생 객체 생성
export async function test5(){
  const student1 = {
    studentNo: "041",
    name: "임꺽정",
    phone : "111-1111-1111",
    email : "lim@email.com",
    sex : "남",
    subjectId: 1
  }

  //학생 추가 (post)
  await axios.post("/students", student1)
  const res1 = await axios.get("/students")
  //마지막에 추가한 학생
  const length = res1.data.length;
  console.log("test5", length, res1.data[length - 1])

  //마지막 학생 삭제(delete)
  await axios.delete("/students/" + res1.data[length - 1].id)

  //삭제 결과 확인
  const res2 = await axios.get("/students");
  console.log("test5", res2.data.length)
}
const form = document.getElementById("loginForm");
const userinput = document.getElementById("username");
const passinput = document.getElementById("password");
const errormessage = document.getElementById("message");
const runalltest = document.getElementById("runTestsBtn");
const clearform = document.getElementById("clearFormBtn");
function showMessage (text , type){
    errormessage.textContent = text;
    errormessage.className = type;
}
function login (username , password) {
    if ( username === "") {
        showMessage ("Username is required" , "error")
      return "Username is required";
    }
    if ( password === "") {
        showMessage ( "Password is required" , "error")
        return  "Password is required";
            }
    if (username === "admin" && password === "admin") {
    showMessage("Login successful! Welcome admin", "success")
    return "Login successful! Welcome admin";
  } else {
    showMessage("Invalid username or password", "error")
    return "Invalid username or password";
  }
}
form.addEventListener("submit", function (a) {
    a.preventDefault();
    const username = userinput.value.trim ();
    const password = passinput.value.trim();
    login (username , password) ;
    }) ;
  clearform.addEventListener("click", function () {
  userinput.value = "";
  passinput.value = "";
  errormessage.textContent = "";
  errormessage.className = "";
  console.clear();
  });
  const testcase = [
    {
    id: 1,
    description: "Username trống",
    input: { username: "", password: "admin" },
    expected: "Username is required",
  },
  {
    id: 2,
    description: "Password trống",
    input: { username: "admin", password: "" },
    expected: "Password is required",
  },
  {
    id: 3,
    description: "Sai username/password",
    input: { username: "duy", password: "001" },
    expected: "Invalid username or password",
  },
  {
    id: 4,
    description: "Không nhập usernam và password",
    input: { username: "", password: "" },
    expected: "Username is required",
  },
  {
    id:5,
    description: "Sai username đúng password",
    input: { username: "duy", password: "admin" },
    expected: "Invalid username or password",
  },
  {
    id:6,
    description: "Đúng username sai password",
    input: { username: "admin", password: "001" },
    expected: "Invalid username or password",
  },
  {
    id :7,
    description: "Đúng thông tin là admin)",
    input: { username: "admin", password: "admin" },
    expected: "Login successful! Welcome admin",
  },
];
function runAlltestcase() {
  let results = [];
  testcase.forEach((test) => {
    const actual = login(test.input.username, test.input.password);
    const passed = actual === test.expected;
    results.push({
      "Test ID": test.id,
      "Mô tả": test.description,
      "Đầu vào": `${test.input.username} / ${test.input.password}`,
      "Kết quả mong đợi": test.expected,
      "Kết quả thực tế": actual,
      "Trạng thái": passed ? " Passed" : " Failed",
    });
  });
  console.clear();
  console.table(results);
  showMessage("Chạy Xong TC", "success");
}
// Nút Run All Tests
runalltest.addEventListener("click", runAlltestcase);













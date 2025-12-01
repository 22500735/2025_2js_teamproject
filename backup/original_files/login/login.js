function login() {
    const id = document.getElementById('userid').value;
    const pw = document.getElementById('userpw').value;

    // 아이디 admin, 비번 1234 확인
    if (id === 'admin' && pw === '1234') {
        alert('로그인 성공! 환영합니다.');
        // 메인 페이지로 이동
        location.href = 'index.html'; 
    } else {
        alert('아이디 또는 비밀번호가 틀렸습니다.\n(ID: admin / PW: 1234)');
    }
}
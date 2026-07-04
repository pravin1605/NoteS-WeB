// =============================
// LOGIN SERVICE
// =============================

const USER = {

    username: "pravin",

    password: "123456"

};

export function validateLogin(username, password) {

    return (

        username === USER.username &&
        password === USER.password

    );

}
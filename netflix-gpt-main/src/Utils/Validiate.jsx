export const checkValidData = (email, password, name) => {
    const isEmailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
    const isPassWordValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);
    if (!name) {
        const isNameValid = /^[a-zA-Z ]+$/.test(name);
        if (!isNameValid) {
            return "Enter a Valid Name";
        }
    }
    if (!isEmailValid) {
        return "Enter a Valid Email";
    }
    if (!isPassWordValid) {
        return "Enter a Vlaid Password";
    }

    return null;
}
class Validator {
  constructor(value) {
    this.value = value;
  }

  email() {
    const regex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.(com|in|net|org|us|co)$/;
    return regex.test(this.value);
  }

  password() {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$^!%*?&#/()])[A-Za-z\d@$^!%*?&#/()]{8,30}$/;
    return regex.test(this.value);
  }
}

export default Validator;

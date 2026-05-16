<template>
  <form @submit="onSubmit" class="form">
    <!-- Email -->
    <div class="field">
      <label>Email:</label>
      <input
        type="email"
        v-model="email"
        v-bind="emailAttrs"
        :class="{
          'valid': showEmailValid,
          'invalid': showEmailInvalid
        }"
      />
      <div class="error">{{ emailError }}</div>
    </div>

    <!-- Пароль -->
    <div class="field">
      <label>Пароль:</label>
      <input
        type="password"
        v-model="password"
        v-bind="passwordAttrs"
        :class="{
          'valid': showPasswordValid,
          'invalid': showPasswordInvalid
        }"
      />
      <div class="error">{{ passwordError }}</div>

      <!-- Критерии -->
      <ul class="criteria">
        <li :class="{ ok: passwordLength }">не менее 8 символов</li>
        <li :class="{ ok: hasDigit }">цифры</li>
        <li :class="{ ok: hasLowercase }">буквы нижнего регистра</li>
        <li :class="{ ok: hasUppercase }">буквы верхнего регистра</li>
        <li :class="{ ok: hasSpecialChar }">спецсимволы (!@#$%^&*)</li>
      </ul>
    </div>

    <div class="field">
      <label>
        <input type="checkbox" v-model="agree" />
        I agree with license agreement
      </label>
    </div>

    <button type="submit" :disabled="!isFormValid">Зарегистрироваться</button>
  </form>
</template>

<script setup>
import { useForm } from 'vee-validate';
import * as yup from 'yup';
import { computed, ref } from 'vue';

const validationSchema = yup.object({
  email: yup.string().email('Некорректный email').required('Email обязателен'),
  password: yup.string()
    .required('Пароль обязателен')
    .min(8, 'Минимум 8 символов')
    .matches(/\d/, 'Нужна цифра')
    .matches(/[a-z]/, 'Нужна строчная буква')
    .matches(/[A-Z]/, 'Нужна заглавная буква')
    .matches(/[!@#$%^&*]/, 'Нужен спецсимвол (!@#$%^&*)')
});

const { defineField, errors, meta } = useForm({
  validationSchema,
  initialValues: { email: '', password: '' }
});

const [email, emailAttrs] = defineField('email');
const [password, passwordAttrs] = defineField('password');

const emailError = computed(() => errors.value.email);
const passwordError = computed(() => errors.value.password);
const agree = ref(false);

// Подсветка только если поле не пустое
const showEmailValid = computed(() => email.value && !emailError.value);
const showEmailInvalid = computed(() => email.value && emailError.value);
const showPasswordValid = computed(() => password.value && !passwordError.value);
const showPasswordInvalid = computed(() => password.value && passwordError.value);

// Критерии пароля
const passwordLength = computed(() => password.value?.length >= 8);
const hasDigit = computed(() => /\d/.test(password.value));
const hasLowercase = computed(() => /[a-z]/.test(password.value));
const hasUppercase = computed(() => /[A-Z]/.test(password.value));
const hasSpecialChar = computed(() => /[!@#$%^&*]/.test(password.value));

// Кнопка активна только если форма валидна и чекбокс отмечен
const isFormValid = computed(() => !errors.value.email && !errors.value.password && agree.value);

const onSubmit = (e) => {
  e.preventDefault();
  if (isFormValid.value) {
    alert(`Регистрация успешна!\n`);
  } else {
    alert('Заполните форму правильно и примите соглашение.');
  }
};
</script>

<style scoped>
.form {
  max-width: 400px;
  margin: 2rem 0 0 3rem;
  text-align: left;
  font-family: sans-serif;
}

.field {
  margin-bottom: 1rem;
}

label {
  display: block;
  margin-bottom: 0.2rem;
  font-weight: 500;
}

input[type="email"],
input[type="password"] {
  width: 100%;
  padding: 0.4rem;
  font-size: 1rem;
  border: 1px solid #888;
  box-sizing: border-box;
}

input.valid {
  border-color: green;
  border-width: 2px;
}
input.invalid {
  border-color: red;
  border-width: 2px;
}

.error {
  color: red;
  font-size: 0.8rem;
  margin-top: 0.2rem;
}

.criteria {
  list-style: none;
  padding-left: 0;
  margin-top: 0.5rem;
  font-size: 0.85rem;
}
.criteria li {
  color: red;
}
.criteria li.ok {
  color: green;
}

button {
  padding: 0.4rem 1rem;
  font-size: 1rem;
  cursor: pointer;
}
button:disabled {
  opacity: 0.6;
  cursor: default;
}
</style>
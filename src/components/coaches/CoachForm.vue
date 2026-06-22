<template>
  <form @submit.prevent="submitForm">
    <div class="form-control" :class="{ invalid: !firstName.isValid }">
      <label for="firstname">First Name</label>
      <input
          id="firstname"
          type="text"
          v-model.trim="firstName.val"
          @blur="clearValidity('firstName')"
      />
      <p v-if="!firstName.isValid">First name must not be empty.</p>
    </div>

    <div class="form-control" :class="{ invalid: !lastName.isValid }">
      <label for="lastname">Last Name</label>
      <input
          id="lastname"
          type="text"
          v-model.trim="lastName.val"
          @blur="clearValidity('lastName')"
      />
      <p v-if="!lastName.isValid">Last name must not be empty.</p>
    </div>

    <div class="form-control" :class="{ invalid: !description.isValid }">
      <label for="description">Description</label>
      <textarea
          id="description"
          rows="5"
          v-model.trim="description.val"
          @blur="clearValidity('description')"
      ></textarea>
      <p v-if="!description.isValid">Description must not be empty.</p>
    </div>

    <div class="form-control" :class="{ invalid: !rate.isValid }">
      <label for="rate">Hourly Rate</label>
      <input
          id="rate"
          type="number"
          v-model.number="rate.val"
          @blur="clearValidity('rate')"
      />
      <p v-if="!rate.isValid">Rate must be greater than 0.</p>
    </div>

    <div class="form-control" :class="{ invalid: !areas.isValid }">
      <h3>Areas of Expertise</h3>

      <div>
        <input
            id="frontend"
            type="checkbox"
            value="frontend"
            v-model="areas.val"
            @change="clearValidity('areas')"
        />
        <label for="frontend">Frontend Development</label>
      </div>

      <div>
        <input
            id="backend"
            type="checkbox"
            value="backend"
            v-model="areas.val"
            @change="clearValidity('areas')"
        />
        <label for="backend">Backend Development</label>
      </div>

      <div>
        <input
            id="career"
            type="checkbox"
            value="career"
            v-model="areas.val"
            @change="clearValidity('areas')"
        />
        <label for="career">Career Advisory</label>
      </div>

      <p v-if="!areas.isValid">
        At least one area of expertise must be selected.
      </p>
    </div>

    <p class="error-message" v-if="!formIsValid">
      Please fix the above errors and submit again.
    </p>

    <base-button type="submit">
      Register
    </base-button>
  </form>
</template>

<script>
export default {
  name: 'CoachForm',

  emits: ['save-data'],

  data() {
    return {
      firstName: {
        val: '',
        isValid: true,
      },
      lastName: {
        val: '',
        isValid: true,
      },
      description: {
        val: '',
        isValid: true,
      },
      rate: {
        val: null,
        isValid: true,
      },
      areas: {
        val: [],
        isValid: true,
      },
      formIsValid: true,
    };
  },

  methods: {
    clearValidity(field) {
      if (this[field]) {
        this[field].isValid = true;
      }
    },

    resetValidation() {
      this.formIsValid = true;

      this.firstName.isValid = true;
      this.lastName.isValid = true;
      this.description.isValid = true;
      this.rate.isValid = true;
      this.areas.isValid = true;
    },

    validateForm() {
      this.resetValidation();

      const firstNameIsValid = !!this.firstName.val;
      const lastNameIsValid = !!this.lastName.val;
      const descriptionIsValid = !!this.description.val;
      const rateIsValid =
          this.rate.val !== null && this.rate.val > 0;
      const areasAreValid = this.areas.val.length > 0;

      this.firstName.isValid = firstNameIsValid;
      this.lastName.isValid = lastNameIsValid;
      this.description.isValid = descriptionIsValid;
      this.rate.isValid = rateIsValid;
      this.areas.isValid = areasAreValid;

      this.formIsValid =
          firstNameIsValid &&
          lastNameIsValid &&
          descriptionIsValid &&
          rateIsValid &&
          areasAreValid;
    },

    submitForm() {
      this.validateForm();

      if (!this.formIsValid) {
        return;
      }

      const formData = {
        first: this.firstName.val,
        last: this.lastName.val,
        desc: this.description.val,
        rate: this.rate.val,
        areas: [...this.areas.val],
      };

      this.$emit('save-data', formData);
    },
  },
};
</script>

<style scoped>
.form-control {
  margin: 0.5rem 0;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: bold;
}

input[type='checkbox'] + label {
  display: inline;
  margin-left: 0.5rem;
  font-weight: normal;
}

input,
textarea {
  display: block;
  width: 100%;
  border: 1px solid #ccc;
  font: inherit;
}

input:focus,
textarea:focus {
  outline: none;
  border-color: #3d008d;
  background-color: #f0e6fd;
}

input[type='checkbox'] {
  display: inline;
  width: auto;
  border: none;
}

input[type='checkbox']:focus {
  outline: 1px solid #3d008d;
}

h3 {
  margin: 0.5rem 0;
  font-size: 1rem;
}

.invalid label {
  color: red;
}

.invalid input,
.invalid textarea {
  border-color: red;
}

.invalid p,
.error-message {
  margin: 0.25rem 0;
  color: red;
}
</style>
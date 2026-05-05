import { Button, TextField, Typography, Grid } from "@material-ui/core";
import axios from "axios";
import React from "react";
import { withStyles } from "@material-ui/core/styles";
import validator from "validator";
import { withRouter, NavLink } from "react-router-dom";

const styles = (theme) => ({
  paper: {
    marginTop: theme.spacing(8),
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  avatar: {
    margin: theme.spacing(1),
    backgroundColor: theme.palette.secondary.main,
  },

  submit: {
    margin: theme.spacing(3, 0, 2),
  },
  link: {
    color: theme.palette.primary.main,
    textDecoration: 'underline',
    '&:focus, &:hover': {
      outline: '2px solid ' + theme.palette.primary.dark,
      outlineOffset: '2px'
    }
  }
});

class SignUp extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      email: "",
      password: "",
      firstName: "",
      lastName: "",
      firstNameError: "",
      lastNameError: "",
      emailError: "",
      passwordError: "",
      signupstatus: "",
    };
  }
  componentDidMount = () => {
    window.localStorage.clear();
    console.log("Sign Up");
  };

  verifyAndCreate = (event) => {
    event.preventDefault();
    this.setState({ signupstatus: "" }, () => {});
    const isValidFirstName = validator.isAlpha(this.state["firstName"]);
    const isValidLastName = validator.isAlpha(this.state["lastName"]);
    const isValidEmail = validator.isEmail(this.state["email"]);
    const isValidPassword = validator.isStrongPassword(this.state["password"]);

    const firstNameError =
      isValidFirstName === true ? "" : "Only alphabets allowed";
    const lastNameError =
      isValidLastName === true ? "" : "Only alphabets allowed";
    const emailError = isValidEmail === true ? "" : "Invalid email address";
    const passwordError =
      isValidPassword === true
        ? ""
        : "Password must be at least 8 characters and include uppercase, lowercase, number, and symbol.";
    this.setState(
      {
        firstNameError,
        lastNameError,
        emailError,
        passwordError,
      },
      () => {}
    );

    const isvalid =
      isValidFirstName &&
      isValidLastName &&
      isValidEmail &&
      isValidPassword &&
      true;

    if (isvalid === false) {
      return;
    }
    const { email, password, firstName, lastName } = this.state;
    const prevemail = JSON.parse(localStorage.getItem("email"));
    const prevpassword = JSON.parse(localStorage.getItem("password"));
    if (prevemail === email && prevpassword === password) {
      localStorage.setItem("logged", JSON.stringify(true));
      return;
    }
    let params =
      "email=" +
      encodeURIComponent(this.state.email) +
      "&" +
      "password=" +
      encodeURIComponent(this.state.password) +
      "&" +
      "firstName=" +
      encodeURIComponent(this.state.firstName) +
      "&" +
      "lastName=" +
      encodeURIComponent(this.state.lastName);

    axios
      .get("/api/signup?" + params)
      .then((s) => {
        this.setState(
          {
            email: "",
            password: "",
            firstName: "",
            lastName: "",
            signupstatus: s.data["status"],
          },
          () => {}
        );
      })
      .catch((e) => {
        console.log(e);
      });
  };

  render() {
    const logged = JSON.parse(localStorage.getItem("logged"));
    const { classes } = this.props;
    return (
      <React.Fragment>
        <div
          style={{
            padding: "25px",
            textAlign: "center",
            margin: "10px",
          }}
        >
          <Typography
            component="h1"
            variant="h4"
            role="status"
            aria-live="polite"
            aria-atomic="true"
            tabIndex={-1}
            id="signupStatus"
          >
            {this.state.signupstatus}
          </Typography>

          <form onSubmit={this.verifyAndCreate} noValidate aria-describedby="formInstructions">
            <Typography id="formInstructions" variant="srOnly">
              All fields are required. First and last names must contain only alphabets. Password must be strong.
            </Typography>
            <Grid container spacing={2} style={{ marginTop: "25px" }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  autoComplete="given-name"
                  name="firstName"
                  variant="outlined"
                  required
                  fullWidth
                  id="firstName"
                  label="First Name"
                  autoFocus
                  value={this.state.firstName}
                  onChange={(e) => {
                    this.setState({ firstName: e.target.value });
                  }}
                  error={this.state.firstNameError.length !== 0}
                  helperText={this.state.firstNameError}
                  aria-describedby={
                    this.state.firstNameError ? "firstName-error" : undefined
                  }
                  inputProps={{
                    'aria-invalid': this.state.firstNameError ? 'true' : 'false'
                  }}
                />
                {this.state.firstNameError && (
                  <span
                    id="firstName-error"
                    style={{ display: 'none' }}
                    aria-live="assertive"
                  >
                    {this.state.firstNameError}
                  </span>
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  variant="outlined"
                  required
                  fullWidth
                  id="lastName"
                  label="Last Name"
                  name="lastName"
                  autoComplete="family-name"
                  value={this.state.lastName}
                  onChange={(e) => {
                    this.setState({ lastName: e.target.value });
                  }}
                  error={this.state.lastNameError.length !== 0}
                  helperText={this.state.lastNameError}
                  aria-describedby={
                    this.state.lastNameError ? "lastName-error" : undefined
                  }
                  inputProps={{
                    'aria-invalid': this.state.lastNameError ? 'true' : 'false'
                  }}
                />
                {this.state.lastNameError && (
                  <span
                    id="lastName-error"
                    style={{ display: 'none' }}
                    aria-live="assertive"
                  >
                    {this.state.lastNameError}
                  </span>
                )}
              </Grid>
              <Grid item xs={12}>
                <TextField
                  variant="outlined"
                  required
                  fullWidth
                  id="email"
                  label="Email Address"
                  name="email"
                  autoComplete="email"
                  value={this.state.email}
                  onChange={(e) => {
                    this.setState({ email: e.target.value });
                  }}
                  error={this.state.emailError.length !== 0}
                  helperText={this.state.emailError}
                  aria-describedby={
                    this.state.emailError ? "email-error" : undefined
                  }
                  inputProps={{
                    'aria-invalid': this.state.emailError ? 'true' : 'false'
                  }}
                />
                {this.state.emailError && (
                  <span
                    id="email-error"
                    style={{ display: 'none' }}
                    aria-live="assertive"
                  >
                    {this.state.emailError}
                  </span>
                )}
              </Grid>
              <Grid item xs={12}>
                <TextField
                  variant="outlined"
                  required
                  fullWidth
                  name="password"
                  label="Password"
                  type="password"
                  id="password"
                  autoComplete="new-password"
                  value={this.state.password}
                  onChange={(e) => {
                    this.setState({ password: e.target.value });
                  }}
                  error={this.state.passwordError.length !== 0}
                  helperText={this.state.passwordError}
                  aria-describedby={
                    this.state.passwordError ? "password-error" : undefined
                  }
                  inputProps={{
                    'aria-invalid': this.state.passwordError ? 'true' : 'false'
                  }}
                />
                {this.state.passwordError && (
                  <span
                    id="password-error"
                    style={{ display: 'none' }}
                    aria-live="assertive"
                  >
                    {this.state.passwordError}
                  </span>
                )}
              </Grid>
            </Grid>
            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              className={classes.submit}
            >
              Sign Up
            </Button>
          </form>
          <Grid container justifyContent="flex-end">
            <Grid item>
              <NavLink to="/login" className={classes.link} tabIndex={0}>
                Already have an account? Sign in
              </NavLink>
            </Grid>
          </Grid>
        </div>
      </React.Fragment>
    );
  }
}

export default withStyles(styles, { withTheme: true })(withRouter(SignUp));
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
  form: {
    width: "100%", // Fix IE 11 issue.
    marginTop: theme.spacing(1),
  },
  submit: {
    margin: theme.spacing(3, 0, 2),
  },
  signupLink: {
    color: theme.palette.primary.main,
    textDecoration: 'underline',
    '&:focus-visible': {
      outline: '2px solid ' + theme.palette.primary.dark,
      outlineOffset: '2px'
    }
  }
});

class Login extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      email: JSON.parse(localStorage.getItem("email")) || "",
      password: JSON.parse(localStorage.getItem("password")) || "",
      loginstatus: "",
      emailError: "",
      passwordError: "",
    };
  }
  componentDidMount = () => {
    console.log("Login");
    window.localStorage.clear();
  };

  verifyAndLogin = (event) => {
    event.preventDefault();
    this.setState({ loginstatus: "" });
    const { history } = this.props;
    const { email, password } = this.state;
    const prevemail = JSON.parse(localStorage.getItem("email"));
    const prevpassword = JSON.parse(localStorage.getItem("password"));
    if (prevemail === email && prevpassword === password) {
      localStorage.setItem("logged", JSON.stringify(true));
      return;
    }
    const isValidEmail = !validator.isEmpty(email);
    const isValidPassword = !validator.isEmpty(password);
    const emailError = isValidEmail ? "" : "Email cannot be empty";
    const passwordError = isValidPassword ? "" : "Password cannot be empty";

    this.setState({
      emailError,
      passwordError,
    });

    if (!isValidEmail || !isValidPassword) {
      return;
    }

    axios
      .get("/api/signin?" + "email=" + encodeURIComponent(email) + "&" + "password=" + encodeURIComponent(password))
      .then((s) => {
        if (s.data.status.indexOf("success") !== -1) {
          const details = s.data.details;
          localStorage.setItem("details", JSON.stringify(details));
          localStorage.setItem("logged", JSON.stringify(true));
          history.push("/");
        } else {
          this.setState({ loginstatus: s.data.status });
          localStorage.setItem("logged", JSON.stringify(false));
        }
      })
      .catch((e) => {
        console.log(e);
      });
  };

  render() {
    const { classes } = this.props;
    const {
      email,
      password,
      emailError,
      passwordError,
      loginstatus
    } = this.state;

    return (
      <main aria-label="Login form" className={classes.paper}>
        <form
          className={classes.form}
          noValidate
          onSubmit={this.verifyAndLogin}
          aria-describedby="loginStatus"
        >
          <Typography
            id="loginStatus"
            variant="h4"
            role="alert"
            aria-live="assertive"
            aria-atomic="true"
            tabIndex={-1}
            style={{ minHeight: '1.5em' }}
          >
            {loginstatus}
          </Typography>

          <TextField
            variant="outlined"
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email Address"
            name="email"
            autoComplete="email"
            autoFocus
            value={email}
            onChange={(e) => this.setState({ email: e.target.value })}
            error={emailError.length !== 0}
            helperText={emailError}
            aria-describedby={emailError ? "email-error" : undefined}
            aria-invalid={emailError ? "true" : "false"}
          />

          <TextField
            variant="outlined"
            margin="normal"
            required
            fullWidth
            name="password"
            label="Password"
            type="password"
            id="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => this.setState({ password: e.target.value })}
            error={passwordError.length !== 0}
            helperText={passwordError}
            aria-describedby={passwordError ? "password-error" : undefined}
            aria-invalid={passwordError ? "true" : "false"}
          />

          {/* Hidden error message elements for aria-describedby */}
          {emailError && (
            <span id="email-error" style={{ display: 'none' }}>
              {emailError}
            </span>
          )}
          {passwordError && (
            <span id="password-error" style={{ display: 'none' }}>
              {passwordError}
            </span>
          )}

          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            className={classes.submit}
          >
            Sign In
          </Button>

          <Grid container justifyContent="flex-end">
            <Grid item>
              <NavLink
                to="/signup"
                className={classes.signupLink}
                aria-label="Sign up for a new account"
              >
                {"Don't have an account? Sign Up"}
              </NavLink>
            </Grid>
          </Grid>
        </form>
      </main>
    );
  }
}

export default withStyles(styles, { withTheme: true })(withRouter(Login));
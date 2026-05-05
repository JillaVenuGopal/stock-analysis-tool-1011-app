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
  signUpLink: {
    color: theme.palette.primary.main,
    textDecoration: 'underline',
    '&:focus, &:hover': {
      textDecoration: 'none',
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
      loginStatusId: 'login-status',
    };
    this.emailInputRef = React.createRef();
    this.passwordInputRef = React.createRef();
    this.loginStatusRef = React.createRef();
  }

  componentDidMount = () => {
    console.log("Login");
    window.localStorage.clear();
  };

  verifyAndLogin = (event) => {
    event.preventDefault();
    this.setState({ loginstatus: "" }, () => {});
    const { history } = this.props;
    const { email, password } = this.state;
    const prevemail = JSON.parse(localStorage.getItem("email"));
    const prevpassword = JSON.parse(localStorage.getItem("password"));

    // Validate inputs
    const emailEmpty = validator.isEmpty(email);
    const passwordEmpty = validator.isEmpty(password);

    const emailError = emailEmpty ? "Email cannot be empty" : "";
    const passwordError = passwordEmpty ? "Password cannot be empty" : "";

    this.setState({ emailError, passwordError, loginstatus: "" }, () => {
      if (emailEmpty) {
        this.emailInputRef.current.focus();
      } else if (passwordEmpty) {
        this.passwordInputRef.current.focus();
      }
    });

    if (emailEmpty || passwordEmpty) {
      return;
    }

    if (prevemail === email && prevpassword === password) {
      localStorage.setItem("logged", JSON.stringify(true));
      history.push("/");
      return;
    }

    axios
      .get("/api/signin?" + "email=" + encodeURIComponent(email) + "&" + "password=" + encodeURIComponent(password))
      .then((s) => {
        if (s["data"]["status"].indexOf("success") !== -1) {
          const details = s["data"]["details"];
          localStorage.setItem("details", JSON.stringify(details));
          localStorage.setItem("logged", JSON.stringify(true));
          history.push("/");
        } else {
          this.setState(
            { loginstatus: s["data"]["status"] },
            () => {
              if (this.loginStatusRef.current) {
                this.loginStatusRef.current.focus();
              }
            }
          );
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
      loginstatus,
      loginStatusId
    } = this.state;

    return (
      <React.Fragment>
        <div
          style={{
            padding: "25px",
            textAlign: "center",
            margin: "10px",
          }}
        >
          {/* ARIA live region for login status messages */}
          <Typography
            tabIndex={-1}
            aria-live="polite"
            aria-atomic="true"
            id={loginStatusId}
            ref={this.loginStatusRef}
            variant="h4"
            style={{ minHeight: '2em' }}
          >
            {loginstatus}
          </Typography>

          {/* Semantic form element with onSubmit handler */}
          <form
            className={classes.form}
            noValidate
            onSubmit={this.verifyAndLogin}
            aria-describedby="form-instructions"
          >
            <Typography id="form-instructions" variant="srOnly">
              Please enter your email and password to sign in.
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
              inputRef={this.emailInputRef}
              value={email}
              onChange={(e) => {
                this.setState({ email: e.target.value });
              }}
              error={emailError.length !== 0}
              helperText={emailError}
              aria-describedby={emailError ? 'email-error-text' : undefined}
              aria-invalid={emailError ? 'true' : 'false'}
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
              inputRef={this.passwordInputRef}
              value={password}
              onChange={(e) => {
                this.setState({ password: e.target.value });
              }}
              error={passwordError.length !== 0}
              helperText={passwordError}
              aria-describedby={passwordError ? 'password-error-text' : undefined}
              aria-invalid={passwordError ? 'true' : 'false'}
            />

            {/* Hidden elements for error descriptions to link aria-describedby */}
            {emailError && (
              <span id="email-error-text" style={{ display: 'none' }}>
                {emailError}
              </span>
            )}
            {passwordError && (
              <span id="password-error-text" style={{ display: 'none' }}>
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
          </form>

          <Grid container justifyContent="center">
            <Grid item>
              <NavLink
                to="/signup"
                className={classes.signUpLink}
                tabIndex={0}
                aria-label="Don't have an account? Sign Up"
              >
                {"Don't have an account? Sign Up"}
              </NavLink>
            </Grid>
          </Grid>
        </div>
      </React.Fragment>
    );
  }
}

export default withStyles(styles, { withTheme: true })(withRouter(Login));
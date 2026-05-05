import { Button, TextField, Typography, Grid, Link } from "@material-ui/core";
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
  link: {
    color: theme.palette.primary.main,
    '&:focus, &:hover': {
      textDecoration: 'underline',
      outline: '2px solid ' + theme.palette.primary.main,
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

    const isEmailEmpty = validator.isEmpty(email);
    const isPasswordEmpty = validator.isEmpty(password);

    const emailError = isEmailEmpty ? "Email cannot be empty" : "";
    const passwordError = isPasswordEmpty ? "Password cannot be empty" : "";

    this.setState({ emailError, passwordError });

    if (isEmailEmpty || isPasswordEmpty) {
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
        console.error(e);
      });
  };

  render() {
    const { classes } = this.props;
    const { loginstatus, emailError, passwordError, email, password } = this.state;

    return (
      <div
        style={{
          padding: "25px",
          textAlign: "center",
          margin: "10px",
        }}
      >
        {/* ARIA live region for login status updates */}
        <Typography
          variant="h4"
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
          tabIndex={-1}
          style={{ minHeight: '2em' }}
        >
          {loginstatus}
        </Typography>

        <form className={classes.form} noValidate onSubmit={this.verifyAndLogin} aria-describedby="login-form-description">
          <Typography id="login-form-description" variant="srOnly">
            Login form with email and password fields. Both fields are required.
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
            aria-required="true"
            aria-describedby={emailError ? "email-error-text" : undefined}
            inputProps={{
              'aria-invalid': emailError ? 'true' : 'false'
            }}
          />
          {emailError && (
            <Typography
              id="email-error-text"
              variant="caption"
              color="error"
              role="alert"
            >
              {emailError}
            </Typography>
          )}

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
            aria-required="true"
            aria-describedby={passwordError ? "password-error-text" : undefined}
            inputProps={{
              'aria-invalid': passwordError ? 'true' : 'false'
            }}
          />
          {passwordError && (
            <Typography
              id="password-error-text"
              variant="caption"
              color="error"
              role="alert"
            >
              {passwordError}
            </Typography>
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
            <Link
              component={NavLink}
              to="/signup"
              variant="body2"
              className={classes.link}
              underline="none"
              tabIndex={0}
            >
              {"Don't have an account? Sign Up"}
            </Link>
          </Grid>
        </Grid>
      </div>
    );
  }
}

export default withStyles(styles, { withTheme: true })(withRouter(Login));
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
  signupLink: {
    color: theme.palette.primary.main,
    '&:focus-visible': {
      outline: `2px solid ${theme.palette.primary.dark}`,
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
      showPassword: false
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

    const isvalid = isValidEmail && isValidPassword;

    if (!isvalid) {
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
          this.setState({ loginstatus: s.data.status }, () => {});
          localStorage.setItem("logged", JSON.stringify(false));
        }
      })
      .catch((e) => {
        console.log(e);
      });
  };

  toggleShowPassword = () => {
    this.setState((prevState) => ({ showPassword: !prevState.showPassword }));
  };

  render() {
    const { classes } = this.props;
    const {
      email,
      password,
      emailError,
      passwordError,
      loginstatus,
      showPassword
    } = this.state;

    return (
      <div
        style={{
          padding: "25px",
          textAlign: "center",
          margin: "10px",
        }}
      >
        {/* ARIA live region for login status messages */}
        <Typography
          variant="h4"
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
          tabIndex={-1}
          style={{ minHeight: '1.5em' }}
        >
          {loginstatus}
        </Typography>

        <form
          className={classes.form}
          noValidate
          onSubmit={this.verifyAndLogin}
          aria-label="Login form"
        >
          <TextField
            variant="outlined"
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email Address"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e) => this.setState({ email: e.target.value })}
            error={emailError.length !== 0}
            helperText={emailError}
            aria-describedby={emailError ? "email-error-text" : undefined}
            inputProps={{
              'aria-invalid': emailError ? 'true' : 'false'
            }}
          />

          <TextField
            variant="outlined"
            margin="normal"
            required
            fullWidth
            name="password"
            label="Password"
            type={showPassword ? "text" : "password"}
            id="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => this.setState({ password: e.target.value })}
            error={passwordError.length !== 0}
            helperText={passwordError}
            aria-describedby={passwordError ? "password-error-text" : undefined}
            inputProps={{
              'aria-invalid': passwordError ? 'true' : 'false'
            }}
          />

          {/* Password visibility toggle button for accessibility */}
          <Button
            aria-pressed={showPassword}
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={this.toggleShowPassword}
            size="small"
            variant="text"
            style={{ textTransform: 'none', marginTop: 0, marginBottom: 16 }}
          >
            {showPassword ? "Hide Password" : "Show Password"}
          </Button>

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
              className={classes.signupLink}
              underline="hover"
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
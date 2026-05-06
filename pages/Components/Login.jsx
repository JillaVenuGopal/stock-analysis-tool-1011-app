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
      loginStatusId: 'login-status-message'
    };
    this.loginStatusRef = React.createRef();
  }

  componentDidMount = () => {
    console.log("Login");
    window.localStorage.clear();
  };

  componentDidUpdate(prevProps, prevState) {
    if (prevState.loginstatus !== this.state.loginstatus && this.loginStatusRef.current) {
      this.loginStatusRef.current.focus();
    }
  }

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

    const isValidEmailEmpty = validator.isEmpty(email);
    const isValidPasswordEmpty = validator.isEmpty(password);

    const emailError = isValidEmailEmpty ? "Email cannot be empty" : "";
    const passwordError = isValidPasswordEmpty ? "Password cannot be empty" : "";

    this.setState({
      emailError,
      passwordError
    });

    const isValid = !isValidEmailEmpty && !isValidPasswordEmpty;

    if (!isValid) {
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
          this.setState({ loginstatus: s["data"]["status"] });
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
      <div
        style={{
          padding: "25px",
          textAlign: "center",
          margin: "10px",
        }}
      >
        <Typography
          tabIndex={-1}
          id={loginStatusId}
          aria-live="assertive"
          aria-atomic="true"
          ref={this.loginStatusRef}
          style={{ minHeight: '1.5em', marginBottom: '1rem', color: 'red' }}
          role="alert"
        >
          {loginstatus}
        </Typography>

        <form
          className={classes.form}
          noValidate
          onSubmit={this.verifyAndLogin}
          aria-describedby="form-instructions"
        >
          <Typography id="form-instructions" variant="srOnly">
            Please enter your email address and password to sign in.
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

          {/* Hidden error message elements for aria-describedby targets */}
          {emailError && (
            <Typography
              id="email-error"
              role="alert"
              style={{ position: 'absolute', left: '-9999px' }}
            >
              {emailError}
            </Typography>
          )}

          {passwordError && (
            <Typography
              id="password-error"
              role="alert"
              style={{ position: 'absolute', left: '-9999px' }}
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
            <NavLink to="/signup" className={classes.signUpLink} tabIndex={0}>
              {"Don't have an account? Sign Up"}
            </NavLink>
          </Grid>
        </Grid>
      </div>
    );
  }
}

export default withStyles(styles, { withTheme: true })(withRouter(Login));
import {
  TextField,
  Typography,
  Tooltip,
  withStyles,
  Grid,
  Avatar
} from "@material-ui/core";
import { Autocomplete } from "@material-ui/lab";
import React from "react";
import axios from "axios";
import { withRouter } from "react-router-dom";

import TrendingUpIcon from "@material-ui/icons/TrendingUp";
const styles = (theme) => ({
  tooltip: {
    backgroundColor: "#fff",
    color: "#b00020",
    maxWidth: "none",
    border: "1px solid #b00020",
    fontSize: theme.typography.pxToRem(14),
    padding: theme.spacing(1)
  },
  large: {
    width: 200,
    height: 200
  },
  notchedOutline: {
    borderWidth: "2px",
    borderColor: "#b00020 !important"
  }
});
class Main extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      companyNames: JSON.parse(localStorage.getItem("companyNames")) || [],
      selectedCompany: null
    };
  }

  componentDidMount = () => {
    const companyNames = JSON.parse(localStorage.getItem("companyNames"));
    if (companyNames != null) {
      return;
    }
    this.getCompanyNames();
  };

  getCompanyNames = () => {
    axios
      .get("/api/companynames")
      .then((s) => {
        if (s.status === 200) {
          this.setState({ companyNames: s.data }, () => {
            localStorage.setItem(
              "companyNames",
              JSON.stringify(this.state.companyNames)
            );
          });
        } else {
          this.setState({ companyNames: [] });
        }
      })
      .catch((e) => console.log(e));
  };

  selectedCompany = (e, val) => {
    const { history } = this.props;
    if (val === null) {
      history.push("/");
      return;
    }
    this.setState({ selectedCompany: val }, () => {
      history.push("/companydetails/" + this.state.selectedCompany);
    });
  };

  render() {
    const logged = JSON.parse(localStorage.getItem("logged"));
    const { classes } = this.props;
    return (
      <main role="main" aria-label="Stock Vestor application">
        <div
          style={{
            backgroundImage: `url(${"/images/stockbg.png"})`,
            height: "600px",
            width: "100%",
            marginTop: 20
          }}
        >
          <Grid
            container
            direction="column"
            justifyContent="center"
            alignItems="center"
            spacing={2}
          >
            <Grid item container justifyContent="center" alignItems="center" spacing={1}>
              <Grid item>
                <Typography
                  variant="h1"
                  component="h1"
                  style={{
                    fontFamily: "cursive",
                    fontSize: 50,
                    color: "#000"
                  }}
                >
                  Stock Vestor
                </Typography>
              </Grid>
              <Grid item>
                <TrendingUpIcon
                  style={{ fontSize: 80 }}
                  aria-hidden="true"
                  focusable="false"
                />
              </Grid>
            </Grid>
            <Grid item>
              <Typography variant="h2" component="h2" tabIndex={-1}>
                Stock analysis tool for investors in India.
              </Typography>
            </Grid>
            <Grid item>
              <Tooltip
                title={
                  logged === null || logged === false ? (
                    <Typography variant="body1" id="signin-tooltip">
                      Sign in to access
                    </Typography>
                  ) : (
                    ""
                  )
                }
                classes={{ tooltip: classes.tooltip }}
                enterTouchDelay={0}
                aria-describedby={logged === null || logged === false ? "signin-tooltip" : undefined}
              >
                <Autocomplete
                  style={{ width: 400 }}
                  id="company-search"
                  freeSolo
                  onChange={(e, val) => {
                    this.selectedCompany(e, val);
                  }}
                  options={this.state.companyNames.map((companyname) => companyname)}
                  getOptionLabel={(option) => option}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Search for companies"
                      margin="normal"
                      variant="outlined"
                      InputLabelProps={{
                        style: { color: "#b00020" },
                        htmlFor: "company-search"
                      }}
                      inputProps={{
                        ...params.inputProps,
                        'aria-label': 'Search for companies',
                        'aria-describedby': logged === null || logged === false ? 'signin-tooltip' : undefined
                      }}
                      InputProps={{
                        ...params.InputProps,
                        classes: {
                          notchedOutline: classes.notchedOutline
                        }
                      }}
                    />
                  )}
                />
              </Tooltip>
            </Grid>
          </Grid>
        </div>
      </main>
    );
  }
}

export default withStyles(styles, { withTheme: true })(withRouter(Main));
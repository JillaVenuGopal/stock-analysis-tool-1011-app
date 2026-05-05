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
    backgroundColor: "inherit",
    color: "#ff0000",
    maxWidth: "none"
  },
  large: {
    width: 200,
    height: 200
  },
  notchedOutline: {
    borderWidth: "2px",
    borderColor: "#ff0000 !important"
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
    console.log("Main");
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
      <React.Fragment>
        <div
          role="img"
          aria-label="Background image showing stock market related graphics"
          style={{
            backgroundImage: `url(${"/images/stockbg.png"})`,
            height: "600px",
            width: "100%",
            marginTop: 20,
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center"
          }}
        >
          <Grid
            container
            direction="column"
            justifyContent="center"
            alignItems="center"
          >
            <Grid item container justifyContent="center" alignItems="center">
              <Grid item>
                <Typography
                  variant="h4"
                  style={{
                    fontFamily: "cursive",
                    fontSize: 50
                  }}
                >
                  Stock Vestor
                </Typography>
              </Grid>
              <Grid item>
                <TrendingUpIcon style={{ fontSize: 80 }} aria-hidden="true" />
              </Grid>
            </Grid>
            <Grid item>
              <Typography variant="h4">
                Stock analysis tool for investors in India.
              </Typography>
            </Grid>
            <Grid item>
              <Tooltip
                title={
                  logged == null || logged === false ? (
                    <Typography variant="h5">Sign in to access</Typography>
                  ) : (
                    <span />
                  )
                }
                classes={{ tooltip: classes.tooltip }}
                enterTouchDelay={0}
                aria-live="polite"
              >
                <Autocomplete
                  disabled={logged !== true}
                  style={{
                    width: 400
                  }}
                  id="company-search"
                  freeSolo
                  onChange={(e, val) => {
                    this.selectedCompany(e, val);
                  }}
                  options={this.state.companyNames.map(
                    (companyname) => companyname
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Search for companies"
                      margin="normal"
                      variant="outlined"
                      InputLabelProps={{
                        style: { color: "#b71c1c" }, // Darker red for better contrast
                        htmlFor: "company-search"
                      }}
                      inputProps={{
                        ...params.inputProps,
                        'aria-autocomplete': 'list',
                        'aria-controls': 'company-search-listbox',
                        id: 'company-search'
                      }}
                      InputProps={{
                        ...params.InputProps,
                        classes: {
                          notchedOutline: classes.notchedOutline
                        }
                      }}
                    />
                  )}
                  ListboxProps={{
                    id: 'company-search-listbox'
                  }}
                />
              </Tooltip>
            </Grid>
          </Grid>
        </div>
      </React.Fragment>
    );
  }
}

export default withStyles(styles, { withTheme: true })(withRouter(Main));
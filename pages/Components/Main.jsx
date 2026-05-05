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
    color: "#ff0000",
    maxWidth: "none",
    border: "1px solid #ff0000",
    padding: theme.spacing(1),
    fontSize: theme.typography.pxToRem(14),
  },
  large: {
    width: 200,
    height: 200
  },
  notchedOutline: {
    borderWidth: "2px",
    borderColor: "#ff0000 !important"
  },
  inputRoot: {
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: '#ff0000',
      borderWidth: 2
    }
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
      <React.Fragment>
        <div
          role="img"
          aria-label="Background showing stock market graph"
          style={{
            backgroundImage: `url(${"/images/stockbg.png"})`,
            height: "600px",
            width: "100%",
            marginTop: 20,
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center'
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
                  component="h1"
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
              <Typography component="h2" variant="h4">
                Stock analysis tool for investors in India.
              </Typography>
            </Grid>
            <Grid item>
              <Tooltip
                title={
                  logged === null || logged === false ? (
                    <Typography variant="body2" role="tooltip">
                      Sign in to access
                    </Typography>
                  ) : (
                    ""
                  )
                }
                classes={{ tooltip: classes.tooltip }}
                disableHoverListener={logged === true}
                enterTouchDelay={0}
                leaveTouchDelay={3000}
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
                  classes={{ inputRoot: classes.inputRoot }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Search for companies"
                      margin="normal"
                      variant="outlined"
                      InputLabelProps={{
                        htmlFor: "company-search",
                        style: { color: "#ff0000" }
                      }}
                      inputProps={{
                        ...params.inputProps,
                        id: "company-search",
                        'aria-autocomplete': 'list',
                        'aria-controls': 'company-search-listbox',
                        'aria-haspopup': 'listbox'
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
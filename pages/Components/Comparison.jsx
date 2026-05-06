import React from "react";
import axios from "axios";
import underscore from "underscore";
import Autocomplete from "@material-ui/lab/Autocomplete";
import {
  FormControl,
  Grid,
  InputLabel,
  Button,
  MenuItem,
  Paper,
  Select,
  Typography,
  TextField,
  Chip,
  Divider,
  Tooltip
} from "@material-ui/core";
import Loader from "react-loader-spinner";
import { NavLink } from "react-router-dom";
import { withStyles } from "@material-ui/core/styles";

import Dashboard from "./Dashboard";

const styles = (theme) => ({
  tooltip: {
    backgroundColor: "#f0f0f0",
    color: "#000000",
    maxWidth: "none"
  }
});

class Comparison extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      companyNames: JSON.parse(localStorage.getItem("companyNames")) || [],
      selectedCompanies: [],
      selectedTimePeriod: "180",
      rate: "1",
      stockkeys: [
        "Date",
        "Open Price",
        "High Price",
        "Low Price",
        "Close Price",
        "WAP",
        "No.of Shares",
        "No. of Trades",
        "Total Turnover (Rs.)",
        "% Deli. Qty to Traded Qty",
        "Spread High-Low",
        "Spread Close-Open"
      ],
      timePeriod: {
        "1 day": "1",
        "7 days": "7",
        "1 month": "30",
        "3 months": "90",
        "6 months": "180",
        "1 year": "360",
        "2 years": "720",
        "5 years": "1800",
        "10 years": "3600"
      },
      stockdetails: [],
      num: 10,
      error: "",
      tooltipopen: false
    };
  }

  componentDidMount = () => {
    console.log("Comparison");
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

  onClickSubmit = async () => {
    if (this.state.selectedCompanies.length < 2) {
      this.setState({ error: "Select at least two companies" }, () => {});
      return;
    } else {
      this.setState({ error: "", loading: true }, () => {});
    }
    let stockdetails = {};
    for (let index = 0; index < this.state.selectedCompanies.length; index++) {
      const company = this.state.selectedCompanies[index];
      stockdetails[company] = {};
    }
    for (let index = 0; index < this.state.selectedCompanies.length; index++) {
      const company = this.state.selectedCompanies[index];
      await axios
        .get("/api/previousdaystockdetails?company=" + company)
        .then((s) => {
          if (s.status === 200) {
            stockdetails[company] = Object.assign(
              stockdetails[company],
              s.data
            );
          }
        })
        .catch((e) => {
          console.log(e);
        });
      await axios
        .get(
          "/api/comparison?days=" +
            this.state.selectedTimePeriod +
            "&rate=" +
            this.state.rate +
            "&company=" +
            company
        )
        .then((s) => {
          if (s.status === 200) {
            stockdetails[company] = Object.assign(
              stockdetails[company],
              s.data
            );
          }
        })
        .catch((e) => {
          console.log(e);
        });
    }
    this.setState({ stockdetails: stockdetails, loading: false }, () => {});
  };

  render() {
    const period = underscore.invert(this.state.timePeriod);
    let logged = JSON.parse(localStorage.getItem("logged"));
    const { classes } = this.props;
    return (
      <React.Fragment>
        <div
          style={{
            padding: "25px"
          }}
        >
          <Grid
            container
            spacing={2}
            direction="row"
            justifyContent="flex-start"
            alignItems="center"
          >
            <Grid item xs={4}>
              <Autocomplete
                multiple
                value={this.state.selectedCompanies}
                onChange={(e, company, reason, detail) => {
                  if (reason === "remove-option") {
                    let companies = { ...this.state.stockdetails };
                    delete companies[detail.option];
                    this.setState({ stockdetails: companies });
                    this.setState((prev) => ({
                      selectedCompanies: prev.selectedCompanies.filter(
                        (c) => c !== detail.option
                      )
                    }));
                  } else {
                    this.setState({ selectedCompanies: company });
                  }
                }}
                id="select-multiple-companies"
                freeSolo={false}
                options={this.state.companyNames}
                getOptionLabel={(option) => option}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Select multiple companies"
                    margin="normal"
                    variant="outlined"
                    helperText={this.state.error}
                    error={this.state.error !== ""}
                    inputProps={{
                      ...params.inputProps,
                      'aria-describedby': this.state.error ? 'company-error-text' : undefined
                    }}
                    id="select-multiple-companies-input"
                    aria-invalid={this.state.error !== ""}
                    aria-required="true"
                  />
                )}
              />
              {this.state.error && (
                <Typography
                  id="company-error-text"
                  role="alert"
                  style={{ color: '#f44336', marginTop: '4px' }}
                >
                  {this.state.error}
                </Typography>
              )}
            </Grid>
            <Grid item>
              <FormControl style={{ minWidth: "150px" }} variant="outlined" required>
                <InputLabel id="trading-period-label">Trading period</InputLabel>
                <Select
                  style={{ width: "100%" }}
                  labelId="trading-period-label"
                  id="trading-period"
                  onChange={(e) => {
                    this.setState({ selectedTimePeriod: e.target.value });
                  }}
                  value={this.state.selectedTimePeriod}
                  label="Trading period"
                >
                  {Object.keys(this.state.timePeriod).map((period) => {
                    return (
                      <MenuItem key={period} value={this.state.timePeriod[period]}>
                        {period}
                      </MenuItem>
                    );
                  })}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={2}>
              <TextField
                type="number"
                style={{ width: "100%" }}
                inputProps={{
                  min: "-100",
                  max: "100",
                  step: "0.01",
                  'aria-valuemin': -100,
                  'aria-valuemax': 100,
                  'aria-valuenow': this.state.rate
                }}
                label="Rate of growth"
                variant="outlined"
                value={this.state.rate}
                onChange={(e) => {
                  this.setState({ rate: e.target.value });
                }}
                id="rate-of-growth"
                aria-required="true"
              />
            </Grid>
            <Grid item>
              <Tooltip
                open={this.state.tooltipopen}
                classes={{ tooltip: classes.tooltip }}
                title={
                  <Typography variant="h6" className={classes.primary}>
                    Sign in to access
                  </Typography>
                }
                interactive
                enterTouchDelay={0}
                leaveTouchDelay={3000}
              >
                <span>
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => {
                      if (logged === true) {
                        this.onClickSubmit();
                      } else {
                        this.setState({ tooltipopen: true });
                      }
                    }}
                    aria-describedby={this.state.tooltipopen ? 'sign-in-tooltip' : undefined}
                    aria-haspopup="true"
                    aria-disabled={logged !== true}
                    disabled={this.state.loading}
                  >
                    Submit
                  </Button>
                </span>
              </Tooltip>
            </Grid>
          </Grid>
          <Divider />
          <Divider />
          {this.state.loading ? (
            <div role="status" aria-live="polite" aria-busy="true" style={{ paddingLeft: "50%" }}>
              <Loader />
              <span className="sr-only">Loading data...</span>
            </div>
          ) : (
            this.state.stockdetails && Object.keys(this.state.stockdetails).length > 0 && (
              <Grid
                container
                spacing={1}
                direction="row"
                justifyContent="flex-start"
                alignItems="center"
                role="list"
                aria-label="Stock details comparison list"
              >
                {Object.keys(this.state.stockdetails).map((company) => {
                  const element = this.state.stockdetails[company];
                  return (
                    <Grid item xs={6} key={company} role="listitem">
                      <Paper
                        style={{
                          display: "flex",
                          padding: "15px",
                          margin: "15px",
                          justifyContent: "center"
                        }}
                        elevation={3}
                        tabIndex={-1}
                        aria-label={`Details for company ${element["company"]}`}
                      >
                        <NavLink
                          to={{
                            pathname: "companydetails/" + element["company"]
                          }}
                          aria-label={`View details for ${element["company"]}`}
                        >
                          <Typography variant="h6">
                            {element["company"]}
                          </Typography>
                        </NavLink>
                      </Paper>
                      <Typography variant="h6">
                        In the last {period[element["totalNumberOfDays"]]}, for{' '}
                        {element["percentOfPositiveDays"]} percent of trading days,
                        positive close price growth rate was more than {element["rate"]} %
                      </Typography>
                      <Divider />
                      <Divider />
                      <Typography variant="h6">
                        In the last {period[element["totalNumberOfDays"]]}, for{' '}
                        {element["percentOfNegativeDays"]} percent of trading days,
                        negative close price growth rate was less than {element["rate"]} %
                      </Typography>
                      <Dashboard company={element["company"]} />
                      <div role="list" aria-label={`Stock details for ${element["company"]}`}>
                        {Object.keys(element).map((key) => {
                          if (key.toLowerCase() === "company") {
                            return null;
                          }
                          let res = key + " : " + element[key];
                          return (
                            <Chip
                              key={key}
                              color="primary"
                              variant="outlined"
                              label={res}
                              style={{ margin: "5px" }}
                              role="listitem"
                              tabIndex={0}
                            />
                          );
                        })}
                      </div>
                    </Grid>
                  );
                })}
              </Grid>
            )
          )}
        </div>
      </React.Fragment>
    );
  }
}

export default withStyles(styles, { withTheme: true })(Comparison);

import {
  Divider,
  Grid,
  Paper,
  Typography,
  withStyles,
  Table,
  TableCell,
  TableBody,
  TableContainer,
  TableRow,
  TableHead,
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Tooltip,
  Button
} from "@material-ui/core";
import React from "react";
import axios from "axios";
import Loader from "react-loader-spinner";
import moment from "moment";

import Dashboard from "./Dashboard";

const styles = (theme) => ({
  paper: {
    display: "flex",
    padding: "15px",
    margin: "15px",
    justifyContent: "center"
  },
  tooltip: {
    backgroundColor: "#f0f0f0",
    color: "#000000",
    maxWidth: "none"
  },
  allitems: {
    "&:hover": {
      backgroundColor: "#15DB95",
      color: "#0D19A3"
    }
  },
  chip: { margin: "5px", backgroundColor: "#ffffff", color: "#5F00E7" }
});

class CompanyDetails extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      companyDetails: JSON.parse(localStorage.getItem("companyDetails")) || [],
      companyCurrentDayStockDetails:
        JSON.parse(localStorage.getItem("companyCurrentDayStockDetails")) || [],
      selectedCompany:
        JSON.parse(localStorage.getItem("selectedCompany")) || "",
      companydetailsloading: false,
      stockdetailsloading: false,
      suggest: JSON.parse(localStorage.getItem("suggest")) || "",
      necessarykeys: [
        "Date",
        "Open Price",
        "High Price",
        "Low Price",
        "Close Price"
      ],
      otherkeys: [
        "WAP",
        "No.of Shares",
        "No. of Trades",
        "Total Turnover (Rs.)",
        "% Deli. Qty to Traded Qty",
        "Spread High-Low",
        "Spread Close-Open"
      ],
      stockdetails: JSON.parse(localStorage.getItem("stockdetails")) || []
    };
  }

  componentDidMount = () => {
    console.log("CompanyDetails");
    const { match } = this.props;
    const company = match.params.company;
    const prevcompany = JSON.parse(localStorage.getItem("selectedCompany"));
    const curdate = moment().format("DD-MM-YYYY");
    const prevdate =
      localStorage.getItem("date") == null
        ? curdate
        : localStorage.getItem("date");

    if (prevcompany === company && prevdate === curdate) {
      return;
    }

    this.setState({ selectedCompany: company }, () => {
      localStorage.setItem(
        "selectedCompany",
        JSON.stringify(this.state.selectedCompany)
      );
      this.getDetails(this.state.selectedCompany);
    });
  };

  getDetails = async (company) => {
    this.getCompanyDetails(company);
    this.getStockDetails(company);
    this.getSuggestion(company);
  };

  getCompanyDetails = async (company) => {
    this.setState({ companydetailsloading: true }, () => {});
    await axios
      .get("/api/companydetails?company=" + company)
      .then((s) => {
        if (s.status === 200) {
          let companyDetails = s.data;

          this.setState(
            { companyDetails: companyDetails, companydetailsloading: false },
            () => {
              localStorage.setItem(
                "companyDetails",
                JSON.stringify(this.state.companyDetails)
              );
            }
          );
        } else {
          this.setState(
            { companyDetails: [], companydetailsloading: false },
            () => {}
          );
        }
      })
      .catch((e) => {
        console.log(e);
        this.setState(
          { companyDetails: [], companydetailsloading: false },
          () => {}
        );
      });
  };

  getStockDetails = async (company) => {
    this.setState({ stockdetailsloading: true }, () => {});
    await axios
      .get("/api/previousdaystockdetails?company=" + company)
      .then((s) => {
        if (s.status === 200) {
          this.setState(
            { stockdetails: s.data, stockdetailsloading: false },
            () => {
              localStorage.setItem(
                "stockdetails",
                JSON.stringify(this.state.stockdetails)
              );
            }
          );
        } else {
          this.setState(
            { stockdetails: [], stockdetailsloading: false },
            () => {}
          );
        }
      })
      .catch((e) => {
        console.log(e);
        this.setState(
          { stockdetails: [], stockdetailsloading: false },
          () => {}
        );
      });
  };

  getSuggestion = async (company) => {
    await axios
      .get("/api/suggest?company=" + company)
      .then((t) => {
        if (t.status === 200) {
          let suggest = t.data["suggest"];
          if (suggest.length === 0) {
            suggest = "hold";
          }
          this.setState({ suggest: suggest }, () => {
            localStorage.setItem("suggest", JSON.stringify(this.state.suggest));
          });
        }
      })
      .catch((e) => {
        console.log(e);
      });
  };

  render() {
    const { classes } = this.props;
    const { suggest, companyDetails, stockdetails, necessarykeys, otherkeys } = this.state;

    // Helper function for suggestion cell background and aria-pressed
    const getSuggestionCellProps = (type) => {
      const isActive = suggest === type;
      return {
        style: {
          backgroundColor: isActive ? '#15DB95' : '#f44336', // green or red
          color: isActive ? '#0D19A3' : '#ffffff',
          fontWeight: isActive ? 'bold' : 'normal'
        },
        'aria-pressed': isActive,
        role: 'button',
        tabIndex: 0,
        onKeyDown: (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            // No action but keyboard focusable for accessibility
          }
        }
      };
    };

    return (
      <React.Fragment>
        <div
          style={{
            padding: "25px"
          }}
        >
          {this.state.selectedCompany !== "" && (
            <div>
              <Paper elevation={3} className={classes.paper} role="region" aria-label={`Details for ${this.state.selectedCompany}`}>
                <Typography variant="h4" component="h1">
                  {this.state.selectedCompany}
                </Typography>
              </Paper>
              <Divider />
              {this.state.companydetailsloading === true ? (
                <Loader
                  style={{ paddingLeft: "50%" }}
                  type="ThreeDots"
                  color="#15DB95"
                  height={80}
                  width={80}
                  aria-label="Loading company details"
                />
              ) : (
                <Grid
                  container
                  spacing={3}
                  justifyContent="center"
                  alignItems="center"
                >
                  <Grid item>
                    <TableContainer component={Paper} aria-label="Company details table">
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell scope="col">Key</TableCell>
                            <TableCell scope="col" align="right">Value</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {Object.keys(companyDetails).map((key) => {
                            if (companyDetails[key] === null) {
                              return null;
                            }
                            return (
                              <TableRow className={classes.allitems} key={key} tabIndex={-1}>
                                <TableCell component="th" scope="row">
                                  {key}
                                </TableCell>
                                <TableCell align="right">
                                  {companyDetails[key]}
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Grid>
                  <Grid item>
                    <TableContainer component={Paper} aria-label="Suggestion table">
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell scope="col">
                              <Typography variant="h4" component="h2">
                                SUGGESTION
                              </Typography>
                            </TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {['sell', 'buy', 'hold'].map((type) => (
                            <TableRow key={type} tabIndex={-1}>
                              <TableCell
                                {...getSuggestionCellProps(type)}
                                aria-label={`${type.toUpperCase()} suggestion${suggest === type ? ', selected' : ''}`}
                              >
                                <Typography variant="h4" component="span">
                                  {type.toUpperCase()}
                                </Typography>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Grid>
                  <Grid item>
                    {this.state.stockdetailsloading === true || stockdetails.length === 0 ? (
                      <Loader
                        style={{ paddingLeft: "50%" }}
                        type="ThreeDots"
                        color="#15DB95"
                        height={80}
                        width={80}
                        aria-label="Loading stock details"
                      />
                    ) : (
                      <TableContainer component={Paper} aria-label="Necessary stock details">
                        <Table>
                          <TableHead>
                            <TableRow>
                              <TableCell scope="col">Key</TableCell>
                              <TableCell scope="col" align="right">Value</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {necessarykeys.map((key) => {
                              return (
                                <TableRow className={classes.allitems} key={key} tabIndex={-1}>
                                  <TableCell component="th" scope="row">
                                    {key}
                                  </TableCell>
                                  <TableCell align="right">
                                    {stockdetails[key]}
                                  </TableCell>
                                </TableRow>
                              );
                            })}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    )}
                    <Tooltip
                      classes={{ tooltip: classes.tooltip }}
                      placement="bottom"
                      title={
                        <Table aria-label="More stock details">
                          <TableBody>
                            {otherkeys.map((key) => (
                              <TableRow key={key} tabIndex={-1}>
                                <TableCell component="th" scope="row">
                                  {key}
                                </TableCell>
                                <TableCell align="right">
                                  {stockdetails[key]}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      }
                      interactive
                      enterTouchDelay={0}
                      leaveTouchDelay={3000}
                      aria-describedby="more-details-tooltip"
                    >
                      <Button
                        variant="contained"
                        color="primary"
                        aria-describedby="more-details-tooltip"
                      >
                        More details
                      </Button>
                    </Tooltip>
                  </Grid>
                </Grid>
              )}
            </div>
          )}

          {this.state.selectedCompany !== "" &&
            stockdetails.length !== 0 && (
              <Dashboard company={this.state.selectedCompany} key="dashboard" />
            )}
        </div>
      </React.Fragment>
    );
  }
}

export default withStyles(styles, { withTheme: true })(CompanyDetails);

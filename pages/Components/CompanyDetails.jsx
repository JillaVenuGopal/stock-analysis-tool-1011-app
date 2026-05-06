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
    const { suggest, companyDetails, companydetailsloading, stockdetailsloading, stockdetails, necessarykeys, otherkeys, selectedCompany } = this.state;

    // Color contrast fix: use colors with sufficient contrast
    // Green: #107C10 (IG green), Red: #D13438 (IG red)
    const suggestColors = {
      sell: "#D13438",
      buy: "#107C10",
      hold: "#605E5C" // neutral dark gray
    };

    return (
      <React.Fragment>
        <div
          style={{
            padding: "25px"
          }}
        >
          {selectedCompany !== "" && (
            <div>
              <Paper elevation={3} className={classes.paper} role="region" aria-label={`Company details for ${selectedCompany}`}>
                <Typography variant="h4" component="h1">
                  {selectedCompany}
                </Typography>
              </Paper>
              <Divider />
              {companydetailsloading === true ? (
                <div role="status" aria-live="polite" aria-busy="true" style={{ paddingLeft: "50%" }}>
                  <Loader
                    type="ThreeDots"
                    color="#15DB95"
                    height={80}
                    width={80}
                    aria-label="Loading company details"
                  />
                </div>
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
                        <TableBody>
                          {Object.keys(companyDetails).map((key) => {
                            if (companyDetails[key] === null) {
                              return <React.Fragment key={key.toString()}></React.Fragment>;
                            }
                            return (
                              <TableRow className={classes.allitems} key={key.toString()}>
                                <TableCell component="th" scope="row">
                                  {key}
                                </TableCell>
                                <TableCell align="right">{companyDetails[key]}</TableCell>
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
                        <TableBody>
                          <TableRow>
                            <TableCell colSpan={2}>
                              <Typography variant="h4" component="h2">
                                SUGGESTION
                              </Typography>
                            </TableCell>
                          </TableRow>
                          {['sell', 'buy', 'hold'].map((action) => (
                            <TableRow key={action}>
                              <TableCell
                                style={{
                                  backgroundColor: suggest === action ? suggestColors[action] : "transparent",
                                  color: suggest === action ? "#FFFFFF" : "#000000"
                                }}
                                aria-current={suggest === action ? 'true' : undefined}
                              >
                                <Typography variant="h5" component="span">
                                  {action.toUpperCase()}
                                </Typography>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Grid>
                  <Grid item>
                    {stockdetailsloading === true || stockdetails.length === 0 ? (
                      <div role="status" aria-live="polite" aria-busy="true" style={{ paddingLeft: "50%" }}>
                        <Loader
                          type="ThreeDots"
                          color="#15DB95"
                          height={80}
                          width={80}
                          aria-label="Loading stock details"
                        />
                      </div>
                    ) : (
                      <TableContainer component={Paper} aria-label="Necessary stock details">
                        <Table>
                          <TableBody>
                            {necessarykeys.map((key) => {
                              return (
                                <TableRow className={classes.allitems} key={key}>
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
                      interactive
                      title={
                        <Table aria-label="More stock details">
                          <TableBody>
                            {otherkeys.map((key) => (
                              <TableRow key={key}>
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
                    >
                      <Button variant="contained" color="primary" aria-describedby="more-details-tooltip">
                        More details
                      </Button>
                    </Tooltip>
                  </Grid>
                </Grid>
              )}
            </div>
          )}

          {selectedCompany !== "" && stockdetails.length !== 0 && (
            <Dashboard company={selectedCompany} key="dashboard" />
          )}
        </div>
      </React.Fragment>
    );
  }
}

export default withStyles(styles, { withTheme: true })(CompanyDetails);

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
  Button,
  TableHead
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
    },
    outline: "none",
    '&:focus-visible': {
      outline: '3px solid #0D19A3',
      outlineOffset: '2px'
    }
  },
  chip: { margin: "5px", backgroundColor: "#ffffff", color: "#5F00E7" },
  suggestCell: {
    color: '#fff',
    padding: theme.spacing(1),
    textAlign: 'center'
  }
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
    this.setState({ companydetailsloading: true });
    try {
      const s = await axios.get("/api/companydetails?company=" + company);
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
        this.setState({ companyDetails: [], companydetailsloading: false });
      }
    } catch (e) {
      console.log(e);
      this.setState({ companyDetails: [], companydetailsloading: false });
    }
  };

  getStockDetails = async (company) => {
    this.setState({ stockdetailsloading: true });
    try {
      const s = await axios.get("/api/previousdaystockdetails?company=" + company);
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
        this.setState({ stockdetails: [], stockdetailsloading: false });
      }
    } catch (e) {
      console.log(e);
      this.setState({ stockdetails: [], stockdetailsloading: false });
    }
  };

  getSuggestion = async (company) => {
    try {
      const t = await axios.get("/api/suggest?company=" + company);
      if (t.status === 200) {
        let suggest = t.data["suggest"];
        if (suggest.length === 0) {
          suggest = "hold";
        }
        this.setState({ suggest: suggest }, () => {
          localStorage.setItem("suggest", JSON.stringify(this.state.suggest));
        });
      }
    } catch (e) {
      console.log(e);
    }
  };

  render() {
    const { classes } = this.props;
    const { companyDetails, companydetailsloading, stockdetailsloading, stockdetails, suggest, necessarykeys, otherkeys, selectedCompany } = this.state;

    // Helper function to get background color and aria-pressed for suggestion
    const getSuggestionStyle = (type) => {
      const isSelected = suggest === type;
      return {
        backgroundColor: isSelected ? '#15DB95' : '#d32f2f',
        color: isSelected ? '#0D19A3' : '#fff'
      };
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
              <Paper elevation={3} className={classes.paper} role="region" aria-label={`${selectedCompany} details` } tabIndex={-1}>
                <Typography variant="h4" component="h1">
                  {selectedCompany}
                </Typography>
              </Paper>
              <Divider />
              {companydetailsloading ? (
                <div role="status" aria-live="polite" aria-busy="true" style={{ paddingLeft: "50%" }}>
                  <Loader
                    type="ThreeDots"
                    color="#0D19A3"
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
                  <Grid item xs={12} md={4}>
                    <TableContainer component={Paper} aria-label="Company details table">
                      <Table size="small">
                        <caption className="sr-only">Company details</caption>
                        <TableBody>
                          {Object.keys(companyDetails).map((key) => {
                            if (companyDetails[key] === null) {
                              return null;
                            }
                            return (
                              <TableRow key={key} className={classes.allitems} tabIndex={0}>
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

                  <Grid item xs={12} md={3}>
                    <TableContainer component={Paper} aria-label="Suggestion table">
                      <Table size="small">
                        <caption className="sr-only">Stock suggestion</caption>
                        <TableHead>
                          <TableRow>
                            <TableCell colSpan={2}>
                              <Typography variant="h6" component="h2">
                                SUGGESTION
                              </Typography>
                            </TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {['sell', 'buy', 'hold'].map((type) => (
                            <TableRow key={type} tabIndex={0}>
                              <TableCell
                                className={classes.suggestCell}
                                style={getSuggestionStyle(type)}
                                aria-pressed={suggest === type}
                                scope="row"
                              >
                                <Typography variant="subtitle1" component="span">
                                  {type.toUpperCase()}
                                </Typography>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Grid>

                  <Grid item xs={12} md={5}>
                    {stockdetailsloading || stockdetails.length === 0 ? (
                      <div role="status" aria-live="polite" aria-busy="true" style={{ paddingLeft: "50%" }}>
                        <Loader
                          type="ThreeDots"
                          color="#0D19A3"
                          height={80}
                          width={80}
                          aria-label="Loading stock details"
                        />
                      </div>
                    ) : (
                      <TableContainer component={Paper} aria-label="Necessary stock details">
                        <Table size="small">
                          <caption className="sr-only">Necessary stock details</caption>
                          <TableBody>
                            {necessarykeys.map((key) => {
                              return (
                                <TableRow key={key} className={classes.allitems} tabIndex={0}>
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
                      enterTouchDelay={0}
                      leaveTouchDelay={3000}
                      title={
                        <Table aria-label="More stock details">
                          <caption className="sr-only">More stock details</caption>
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
                    >
                      <Button
                        variant="contained"
                        color="primary"
                        aria-describedby="more-details-tooltip"
                      >
                        more details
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

import React from "react";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Tooltip,
  Typography
} from "@material-ui/core";
import axios from "axios";
import Loader from "react-loader-spinner";
import {
  DataGrid,
  GridToolbarContainer,
  GridToolbarExport
} from "@material-ui/data-grid";
import moment from "moment";
import { withStyles } from "@material-ui/core/styles";

const styles = (theme) => ({
  tooltip: {
    backgroundColor: "#000000",
    color: "#FFFFFF",
    maxWidth: "none"
  },
  focusVisible: {
    outline: '2px solid #15DB95',
    outlineOffset: '2px'
  }
});

class Simulation extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      cols: JSON.parse(localStorage.getItem("cols")) || [],
      loading: false,
      tooltipopen: false,
      days: JSON.parse(localStorage.getItem("days")) || "",
      rows: JSON.parse(localStorage.getItem("rows")) || []
    };
  }

  componentDidMount = () => {
    console.log("Simulation");
  };

  onSelectDays = async (e) => {
    const days = e.target.value;
    const prevdays = localStorage.getItem("days");
    const curdate = moment().format("DD-MM-YYYY");
    const prevdate =
      localStorage.getItem("date") == null
        ? curdate
        : localStorage.getItem("date");

    if (days == prevdays && prevdate == curdate) {
      return;
    }
    this.setState({ days: days, tooltipopen: false }, () => {
      localStorage.setItem("days", JSON.stringify(this.state.days));
    });

    this.setState({ loading: true }, () => {});
    await axios
      .get("/api/simulationtop" + "?" + "days=" + days)
      .then((s) => {
        if (s.status === 200) {
          let response = s.data;
          const rows = response;
          let cols = [];
          Object.keys(rows[0]).map((key) => {
            cols.push({ field: key, headerName: key, width: 150 });
          });

          for (let i = 0; i < cols.length; i++) {
            const element = cols[i];
            if (element["field"] == "company") {
              element["width"] = 300;
              cols[i] = element;
            }
            if (element["field"] == "predicted") {
              cols.splice(i, 1);
            }
          }
          this.setState({ rows: rows, cols: cols, loading: false }, () => {
            localStorage.setItem("rows", JSON.stringify(this.state.rows));
            localStorage.setItem("cols", JSON.stringify(this.state.cols));
          });
        } else {
          this.setState({ rows: [], cols: [], loading: false }, () => {});
        }
      })
      .catch((e) => {
        this.setState({ rows: [], cols: [], loading: false }, () => {});
        console.log(e);
      });
  };

  exportToCSV = () => {
    return (
      <GridToolbarContainer>
        <GridToolbarExport aria-label="Export data to CSV" />
      </GridToolbarContainer>
    );
  };

  handleTooltipClose = () => {
    this.setState({ tooltipopen: false });
  };

  render() {
    const today = new Date();
    let logged = JSON.parse(localStorage.getItem("logged"));
    const { classes } = this.props;
    return (
      <React.Fragment>
        <div
          style={{
            padding: "25px"
          }}
        >
          <Tooltip
            open={this.state.tooltipopen}
            onClose={this.handleTooltipClose}
            classes={{ tooltip: classes.tooltip }}
            title={
              <Typography variant="h6" className={classes.primary} role="tooltip">
                Sign in to access
              </Typography>
            }
            interactive
            enterTouchDelay={0}
            leaveTouchDelay={3000}
            disableFocusListener={false}
            disableHoverListener={false}
            disableTouchListener={false}
          >
            <FormControl style={{ minWidth: "150px" }} variant="outlined" fullWidth>
              <InputLabel htmlFor="days-select">Days</InputLabel>
              <Select
                style={{ width: "100%" }}
                labelId="days-label"
                id="days-select"
                inputProps={{
                  id: 'days-select',
                  'aria-describedby': this.state.tooltipopen ? 'days-tooltip' : undefined
                }}
                label="Days"
                onChange={(e) => {
                  const val = e.target.value;
                  if (logged === true) {
                    this.onSelectDays(e);
                  } else {
                    this.setState({
                      days: val,
                      tooltipopen: true
                    });
                  }
                }}
                value={this.state.days}
                MenuProps={{
                  PaperProps: {
                    style: {
                      maxHeight: 48 * 4.5 + 8,
                      width: 250
                    }
                  }
                }}
              >
                {[30, 60, 90, 180, 360, 720].map((period) => {
                  return (
                    <MenuItem key={period.toString()} value={period} aria-label={`${period} days`}> {/* Added aria-label for clarity */}
                      {period} days
                    </MenuItem>
                  );
                })}
              </Select>
            </FormControl>
          </Tooltip>

          {this.state.loading ? (
            <div role="status" aria-live="polite" aria-busy="true">
              <Loader
                type="ThreeDots"
                color="#15DB95"
                height={80}
                width={80}
                aria-label="Loading data"
              />
            </div>
          ) : (
            this.state.rows.length !== 0 && (
              <DataGrid
                rows={this.state.rows}
                columns={this.state.cols}
                autoHeight
                disableSelectionOnClick
                components={{
                  Toolbar: this.exportToCSV
                }}
                aria-label="Simulation data table"
                getRowId={(row) => row.id || row.company || JSON.stringify(row)}
                pagination
                pageSize={25}
                rowsPerPageOptions={[25, 50, 100]}
                componentsProps={{
                  pagination: {
                    'aria-label': 'Table pagination'
                  }
                }}
                sx={{
                  '& .MuiDataGrid-cell:focus': {
                    outline: '2px solid #15DB95',
                    outlineOffset: '2px'
                  },
                  '& .MuiDataGrid-columnHeader:focus': {
                    outline: '2px solid #15DB95',
                    outlineOffset: '2px'
                  }
                }}
              />
            )
          )}
        </div>
      </React.Fragment>
    );
  }
}

export default withStyles(styles, { withTheme: true })(Simulation);

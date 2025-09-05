import React, { useContext, useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableFooter from "@mui/material/TableFooter";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import IconButton from "@mui/material/IconButton";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import TextField from "@mui/material/TextField";
import TableHead from "@mui/material/TableHead";
import { GlobalContext } from "../../Context/GlobalContext";
import TextFeildComponent from "../../Component/TextFeildComponent/TextFeildComponent";
import SectionTitle from "../SectionTitle/SectionTitle";
import CustomTableCell from "../CustomTableCell/CustomTableCell";

const StaticTableComponent = ({
  headersList,
  formData,
  firstCellMinWidth,
  firstColsCells,
  firstHeadCell,
  isHiddenFirstCol,
  isNestedName,
  title,
  childAfter,
  minCellWidth,
}) => {
  return (
    <div>
      <SectionTitle title={title} />
      <div className="px-md-3">
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 200 }} aria-label="custom pagination table">
            <TableHead sx={{ bgcolor: "#07706d" }}>
              <TableRow>
                {isHiddenFirstCol == true ? (
                  <></>
                ) : (
                  <CustomTableCell
                    isHead={true}
                    minWidth={!firstCellMinWidth ? 130 : firstCellMinWidth}
                    content={firstHeadCell !== "#" ? "" : firstHeadCell}
                  />
                )}
                {headersList.map((head, headIndex) => (
                  <CustomTableCell
                    key={head.name ? head.name : headIndex}
                    minWidth={minCellWidth}
                    isHead={true}
                    content={head.label}
                  />
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {firstColsCells.map((firstCell, cellIndex) => (
                <TableRow key={firstCell.name}>
                  {isHiddenFirstCol == true ? (
                    <></>
                  ) : (
                    <CustomTableCell
                      key={`first-col-${cellIndex}`}
                      minWidth={!firstCellMinWidth ? 130 : firstCellMinWidth}
                      fontWeight="bold"
                      noPadding={true}
                      content={isHiddenFirstCol == true ? "" : firstCell.label}
                    />
                  )}

                  {headersList.map((head, headIndex) => (
                    <CustomTableCell
                      key={headIndex.name}
                      noPadding={true}
                      minWidth={minCellWidth}
                      content={
                        <TextFeildComponent
                          isHidden={true}
                          input={head}
                          formData={formData}
                          nestedName={
                            isNestedName == true
                              ? `${head.name}_${
                                  firstCell.name ? firstCell.name : cellIndex
                                }`
                              : null
                          }
                          initialDataName={
                            isNestedName == true ? firstHeadCell : ""
                          }
                        />
                      }
                    />
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
      {childAfter}
    </div>
  );
};

export default StaticTableComponent;

import React from "react";
import { MdNavigateNext } from "react-icons/md";
import { GrFormPrevious } from "react-icons/gr";

export const Controls = ({ setIndex, images }) => {
  return (
    <div className="mozgatom"
      style={{
        display: "flex",
        justifyContent: "space-between",
        
        maxWidth: "100%",
        position: "absolute",
        
        cursor: "pointer",
      }}
    >
      <div
        onClick={() =>
          setIndex((prev) => (prev > 1 ? prev - 1 : images.length))
        }
        style={{
          width: "auto",
          maxWidth:"50px",
          maxHeight:"50px",
          padding: "10px",
          height: "auto",
          color: "white",
          border: "1px solid black",
          boxShadow: "0 0 1px 1px black",
          textAlign: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          backgroundColor: "gray",
        }}
      >
        {" "}
        <GrFormPrevious
          style={{
            marginLeft: "-2px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            
            textAlign: "center",
          }}
          size={40}
        />
      </div>
      <div
        onClick={() =>
          setIndex((prev) => (prev < images.length ? prev + 1 : 1))
        }
        style={{
          maxWidth:"50px",
          maxHeight:"50px",
          width: "auto",
          fontSize: "30px",
          height: "auto",
          padding: "10px",
          color: "white",
          border: "1px solid black",
          boxShadow: "0 0 1px 1px black",
          textAlign: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          backgroundColor: "gray",
        }}
      >
        <MdNavigateNext
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            marginLeft: "-2px",
          }}
          size={40}
        />
      </div>
    </div>
  );
};

// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Calculator {
    uint256 public result;
    
    function add(uint256 a, uint256 b) public returns (uint256) {
        result = a + b;
        return result;
    }
    
    function subtract(uint256 a, uint256 b) public returns (uint256) {
        result = a - b;
        return result;
    }
    
    function multiply(uint256 a, uint256 b) public returns (uint256) {
        result = a * b;
        return result;
    }
}
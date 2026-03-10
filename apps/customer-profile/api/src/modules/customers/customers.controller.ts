/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: customers.controller.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: CustomersController
 * Description: Handles customers HTTP routes for the API workspace.
 */

import { Body, Controller, Delete, Get, Param, Post, Put, Query } from "@nestjs/common";
import type { CustomerMutationInput } from "../../shared-contracts";
import { CustomersService } from "./customers.service";

@Controller("customers")
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  @Get()
  listCustomers(@Query("q") query = "") {
    return this.customersService.list(query);
  }

  @Get(":id")
  readCustomer(@Param("id") id: string) {
    return this.customersService.readOne(id);
  }

  @Post()
  createCustomer(@Body() input: CustomerMutationInput) {
    return this.customersService.create(input);
  }

  @Put(":id")
  updateCustomer(@Param("id") id: string, @Body() input: CustomerMutationInput) {
    return this.customersService.update(id, input);
  }

  @Delete(":id")
  deleteCustomer(@Param("id") id: string) {
    return this.customersService.remove(id);
  }
}

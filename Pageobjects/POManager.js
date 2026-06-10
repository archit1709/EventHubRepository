
import { Page } from "@playwright/test";
import { viewBooking } from "./viewBooking";
import { BookingConfirmation } from "./bookingConfirmation";
import { ViewBookingdetails } from "./viewBookingDetails";
 class POManager {

    constructor(page) {
        this.page = page;
        this.viewBookingPage = new viewBooking(this.page);
        this.bookingConfirmation = new BookingConfirmation(this.page);
        this.viewBookingDetails = new ViewBookingdetails(this.page);
    }

}

module.exports = { POManager }
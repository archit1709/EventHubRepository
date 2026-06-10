class BookingConfirmation {
    constructor(page) {
        this.page = page;
        this.customerNameLocator = page.locator('#customerName');
        this.customerEmailLocator = page.locator('#customer-email');
        this.customerPhoneLocator = page.locator('#phone');
        this.confirmBookingLocator = page.locator('#confirm-booking');
    }

    async getBookingConfirmationText() {
        return await this.page.getByText('Booking Confirmation').textContent();
    }

    async enterCustomerName(customerName) {
        await this.customerNameLocator.fill(customerName);
    }

    async enterCustomerEmail(customerEmail) {
        await this.customerEmailLocator.fill(customerEmail);
    }

    async enterCustomerPhone(customerPhone) {
        await this.customerPhoneLocator.fill(customerPhone);
    }

    async clickConfirmBooking() {
        await this.confirmBookingLocator.click();
    }
}


module.exports = { BookingConfirmation }
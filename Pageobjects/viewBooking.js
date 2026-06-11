class viewBooking {
    constructor(page) {
        this.page = page;
        this.viewBooking = page.locator('button:has-text("View My Bookings")');
        this.bookingReference = page.locator('.booking-ref');
        this.viewDetails = page.locator('button:has-text("View Details")');
        //this.bookingReferenceText = page.locator('.flex span[class*="font-medium"]');
    }   
   //comment
    async clickViewBooking() {
        await this.viewBooking.click();
    }

    async getReferenceText() {
        return await this.bookingReference.first().textContent();
    }

    async clickViewDetails() {
        await this.viewDetails.first().click();
    }

    async getBookingDetails(){
        return {

            bookingRef: ((await this.page.locator('.booking-ref').nth(0).textContent()) || '').trim(),
             eventName: ((await this.page.locator('h3').nth(0).textContent()) || '').trim(),
             location: (((await this.page.locator("span:has-text('📍')").nth(0).textContent()) || '')
        .replace('📍', '')
        .trim())
        };
        
     }
}

module.exports = { viewBooking }
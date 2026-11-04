const PaymentModal = () => {
  return (
    <div
      id="paymentModal"
      className="fixed inset-0 z-50 hidden target:flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
    >
      <div className="relative w-full max-w-md bg-white rounded-lg shadow-2xl p-8">

        {/* Close button */}
        <a
          href="#"
          className="absolute right-4 top-3 text-gray-400 hover:text-gray-700 text-2xl"
        >
          &times;
        </a>

        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Payment Method.
          </h2>

          <p className="text-xs text-gray-500 mt-1">
            Effortlessly manage your purchases and checkout with ease.
          </p>

          {/* Payment providers */}
          <div className="flex justify-center items-center gap-5 mt-4 text-sm font-bold">
            <span>VISA</span>
            <span>stripe</span>
            <span className="bg-black text-white px-2 py-1 rounded">🔴🟡</span>
            <span className="text-xl">℘</span>
            <span className="text-lg">●</span>
          </div>
        </div>

        {/* Card Number */}
        <div className="mb-4">
          <label className="block text-sm text-gray-600 mb-1">
            Card Number
          </label>

          <div className="relative">
            <input
              type="text"
              placeholder="5355 0348 5945 5045"
              className="w-full rounded-md border border-gray-200 bg-cyan-50/50 px-3 py-3 text-sm outline-none focus:border-sky-400"
            />

            <span className="absolute right-4 top-1/2 -translate-y-1/2 flex">
              <span className="h-3 w-3 rounded-full bg-red-500"></span>
              <span className="-ml-1 h-3 w-3 rounded-full bg-yellow-500"></span>
            </span>
          </div>
        </div>

        {/* CVV and Expiry */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              CVV
            </label>
            <input
              type="text"
              placeholder="0522"
              className="w-full rounded-md border border-gray-200 bg-cyan-50/50 px-3 py-3 text-sm outline-none focus:border-sky-400"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Expires
            </label>
            <input
              type="text"
              placeholder="07/06/2024"
              className="w-full rounded-md border border-gray-200 bg-cyan-50/50 px-3 py-3 text-sm outline-none focus:border-sky-400"
            />
          </div>
        </div>

        {/* Save card */}
        <label className="flex items-center gap-1.5 text-xs text-gray-500 mb-6">
          <input type="checkbox" defaultChecked className="accent-teal-900" />
          Save my debit card information
        </label>

        {/* Checkout */}
        <button
          type="button"
          className="w-full rounded-md bg-[#001c1b] py-3 text-sm font-medium text-white hover:bg-teal-900 transition"
        >
          Checkout
        </button>

      </div>
    </div>
  );
};

export default PaymentModal;
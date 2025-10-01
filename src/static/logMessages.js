const logMessages = {
  // Server/DB related messages
  MODELS_LOADED: 'Models are loaded successfully',
  DB_CONNECTION_SUCCESS: 'Database connected successfully',
  DB_SYNC_SUCCESS: 'Database synced successfully',
  SERVER_START: (port) => `The app has been started on port ${port}`,
  SERVER_START_ERROR: (error) =>
    `Error starting the server: ${JSON.stringify(error)}`,
  SERVER_STOP: 'Received kill signal, shutting down gracefully',
  SERVER_CLOSE_ERROR: (error) =>
    `Error closing the server: ${JSON.stringify(error)}`,
  SERVER_CLOSE_SUCCESS: 'Server closed successfully',
  DATABASE_CLOSE_SUCCESS: 'Database connection closed successfully',
  DATABASE_CLOSE_ERROR: (error) =>
    `Error closing the database connection: ${JSON.stringify(error)}`,
  INTERNAL_SERVER_ERROR: 'Internal Server Error',

  // Auth related messages
  COOKIES_MISSING: 'Authentication cookies are missing.',
  AUTH_TOKEN_MISSING: 'Authorization token is missing.',
  AUTH_TOKEN_EXPIRED: 'Authorization token has expired.',
  AUTH_TOKEN_INVALID: 'Authorization token is invalid.',
  USER_NOT_FOUND: 'User not found.',

  // Validation related messages
  VALIDATION_ERROR: 'Validation error occurred',

  // Driver related messages
  DRIVER_LICENSE_EXISTS: 'Driver license number already exists',
  DRIVER_NOT_FOUND: 'Driver not found',
  DRIVER_CREATED: 'Driver created successfully',
  DRIVER_CREATION_FAILED: 'Failed to create driver',
  DRIVER_UPDATED: 'Driver updated successfully',
  DRIVER_UPDATE_FAILED: 'Failed to update driver',
  DRIVER_DELETED: 'Driver deleted successfully',
  DRIVER_DELETE_FAILED: 'Failed to delete driver',
  DRIVER_FETCHED: 'Driver fetched successfully',
  DRIVER_FETCH_FAILED: 'Failed to fetch driver',
  DRIVERS_FETCHED_ALL: 'All drivers fetched successfully',
  DRIVER_DELETE_SUCCESS: 'Driver deleted successfully',
  DRIVER_UPDATE_SUCCESS: 'Driver updated successfully',
  DRIVER_CREATE_SUCCESS: 'Driver created successfully',

  // Document related messages
  DOCUMENT_NOT_FOUND: 'Document not found',
  DOCUMENT_CREATED: 'Document created successfully',
  DOCUMENT_CREATION_FAILED: 'Failed to create document',
  DOCUMENT_UPDATED: 'Document updated successfully',
  DOCUMENT_UPDATE_FAILED: 'Failed to update document',
  DOCUMENT_DELETED: 'Document deleted successfully',
  DOCUMENT_DELETE_FAILED: 'Failed to delete document',
  DOCUMENT_FETCHED: 'Document fetched successfully',
  DOCUMENT_FETCH_FAILED: 'Failed to fetch document',
  DOCUMENTS_FETCHED_ALL: 'All documents fetched successfully',
  DOCUMENT_LICENSE_REQUIRED: 'License copy document is required',
  DOCUMENT_LICENSE_MISSING: 'Missing required document type: licenseCopy',
  DOCUMENT_INVALID_IDS: 'Invalid document IDs: ',
  DOCUMENT_NO_FILES: 'No files uploaded.',
  DOCUMENT_NO_SUCCESSFUL_UPLOADS: 'No documents were successfully uploaded.',
  DOCUMENT_UPLOAD_WARNING:'Some documents failed to upload. {successCount} succeeded, {failedCount} failed.',
  
  //vehicle related messages
  VEHICLE_CREATED: 'Vehicle created successfully',
  VEHICLE_CREATED_FAILED: 'Failed to create vehicle',
  VEHICLE_DELETED: 'Vehicle deleted successfully',
  VEHICLE_DELETED_FAILED: 'Failed to delete vehicle',
  VEHICLE_FETCHED: 'Vehicle fetched successfully',
  VEHICLE_FETCH_FAILED: 'Failed to fetch vehicle',
  VEHICLE_UPDATED: 'Vehicle updated successfully',
  VEHICLE_UPDATE_FAILED: 'Failed to update vehicle',
  VEHICLE_FETCHED_ALL: 'All vehicles fetched successfully',
  VEHICLE_NOT_FOUND: 'Vehicle not found',

  /// VEHICLE TYPE
  VEHICLE_TYPE_LIST: 'Vehicle type list',
  VEHICLE_TYPE_FETCHED: 'Vehicle type fetched successfully',
  VEHICLE_TYPE_FETCH_FAILED: 'Failed to fetch vehicle type',
  VEHICLE_TYPE_NOT_FOUND: 'Vehicle type not found',
  
  // Booking Type related messages
  BOOKING_TYPE_FETCHED: 'Booking type fetched successfully',
  BOOKING_TYPE_FETCH_FAILED: 'Failed to fetch booking type',
  BOOKING_TYPE_NOT_FOUND: 'Booking type not found',
  BOOKING_TYPE_CREATED: 'Booking type created successfully',
  BOOKING_TYPE_LIST: 'Booking type list fetched successfully',
  
  // Booking related messages
  BOOKING_CREATED: 'Booking created successfully',
  BOOKING_CREATION_FAILED: 'Failed to create booking',
  BOOKING_UPDATED: 'Booking updated successfully',
  BOOKING_UPDATE_FAILED: 'Failed to update booking',
  BOOKING_DELETED: 'Booking deleted successfully',
  BOOKING_DELETE_FAILED: 'Failed to delete booking',
  BOOKING_FETCHED: 'Booking fetched successfully',
  BOOKING_FETCH_FAILED: 'Failed to fetch booking',
  BOOKING_LIST: 'All bookings fetched successfully',
  BOOKING_NOT_FOUND: 'Booking not found',
  BOOKING_STATUS_UPDATED: 'Booking status updated successfully',
  BOOKING_STATUS_UPDATE_FAILED: 'Failed to update booking status',
  BOOKING_ASSIGNED: 'Vehicle and driver assigned to booking successfully',
  BOOKING_ASSIGNMENT_FAILED: 'Failed to assign vehicle and driver to booking',
  SQL_PATCHES_SUCCESS: 'SQL patches applied successfully',

  // Booking allocation/driver allocation
  BOOKING_NOT_PENDING: 'Only pending bookings can be allocated',
  INVALID_DRIVER_OR_VEHICLE: 'Invalid driver or vehicle reference',
  DRIVER_ALLOCATED: 'Driver allocated successfully',
  DRIVER_ALLOCATION_FAILED: 'Driver allocation failed',
  VEHICLE_NOT_ASSOCIATED_WITH_DRIVER: 'Vehicle is not associated with the specified driver',
};

export default logMessages;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../services/api';

export const fetchAvailableSlots = createAsyncThunk('slots/fetchAvailable', async ({ shopId, date }, { rejectWithValue }) => {
  try {
    const response = await API.get(`/consumer/slots?shopId=${shopId || ''}&date=${date || ''}`);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.error || 'Failed to fetch slots.');
  }
});

export const bookTimeSlot = createAsyncThunk('slots/book', async (bookingPayload, { rejectWithValue, dispatch }) => {
  try {
    const response = await API.post('/consumer/slots/book', bookingPayload);
    dispatch(fetchAvailableSlots({ date: bookingPayload.date }));

    // Real-time multi-tab & device synchronization broadcast
    try {
      if (typeof window !== 'undefined') {
        if ('BroadcastChannel' in window) {
          const bc = new BroadcastChannel('rationsetu_realtime_events');
          bc.postMessage({
            type: 'SLOT_BOOKED',
            payload: response.data.booking,
            timestamp: Date.now()
          });
        }
        localStorage.setItem('rationsetu_last_booking_event', JSON.stringify({
          type: 'SLOT_BOOKED',
          payload: response.data.booking,
          timestamp: Date.now()
        }));
      }
    } catch (e) {
      console.warn('Real-time sync broadcast notice:', e);
    }

    return response.data.booking;
  } catch (err) {
    return rejectWithValue(err.response?.data?.error || 'Slot booking failed.');
  }
});

export const cancelSlotBooking = createAsyncThunk('slots/cancel', async (bookingId, { rejectWithValue, dispatch }) => {
  try {
    const response = await API.delete(`/consumer/slots/${bookingId}`);
    dispatch(fetchAvailableSlots({ date: response.data.booking?.date }));

    // Real-time multi-tab & device synchronization broadcast
    try {
      if (typeof window !== 'undefined') {
        if ('BroadcastChannel' in window) {
          const bc = new BroadcastChannel('rationsetu_realtime_events');
          bc.postMessage({
            type: 'SLOT_CANCELLED',
            payload: response.data.booking,
            timestamp: Date.now()
          });
        }
        localStorage.setItem('rationsetu_last_booking_event', JSON.stringify({
          type: 'SLOT_CANCELLED',
          payload: response.data.booking,
          timestamp: Date.now()
        }));
      }
    } catch (e) {
      console.warn('Real-time sync broadcast notice:', e);
    }

    return response.data.booking;
  } catch (err) {
    return rejectWithValue(err.response?.data?.error || 'Failed to cancel slot.');
  }
});

const slotSlice = createSlice({
  name: 'slots',
  initialState: {
    slots: [],
    targetDate: new Date().toISOString().slice(0, 10),
    activeBooking: null,
    loading: false,
    error: null,
    successMessage: null
  },
  reducers: {
    setTargetDate: (state, action) => {
      state.targetDate = action.payload;
    },
    clearSlotMessage: (state) => {
      state.error = null;
      state.successMessage = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAvailableSlots.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAvailableSlots.fulfilled, (state, action) => {
        state.loading = false;
        state.slots = action.payload.slots;
        state.activeBooking = action.payload.activeBooking || null;
      })
      .addCase(fetchAvailableSlots.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(bookTimeSlot.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(bookTimeSlot.fulfilled, (state, action) => {
        state.loading = false;
        state.activeBooking = action.payload;
        state.successMessage = 'Slot booked successfully!';
      })
      .addCase(bookTimeSlot.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(cancelSlotBooking.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(cancelSlotBooking.fulfilled, (state) => {
        state.loading = false;
        state.activeBooking = null;
        state.successMessage = 'Slot booking cancelled. The spot has been freed up.';
      })
      .addCase(cancelSlotBooking.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { setTargetDate, clearSlotMessage } = slotSlice.actions;
export default slotSlice.reducer;

import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import {
  getListingCards,
  getListingDetail,
  listingByIdInputSchema,
  listingsListInputSchema,
  listingsSearchInputSchema,
  preCountListings,
  searchListings
} from "@/server/services/listingsService";

export const listingsRouter = createTRPCRouter({
  list: publicProcedure.input(listingsListInputSchema).query(({ ctx, input }) => {
    return getListingCards(ctx, input);
  }),
  byId: publicProcedure.input(listingByIdInputSchema).query(({ ctx, input }) => {
    return getListingDetail(ctx, input);
  }),
  preCount: publicProcedure.input(listingsSearchInputSchema).query(({ ctx, input }) => {
    return preCountListings(ctx, input);
  }),
  search: publicProcedure.input(listingsSearchInputSchema).query(({ ctx, input }) => {
    return searchListings(ctx, input);
  })
});

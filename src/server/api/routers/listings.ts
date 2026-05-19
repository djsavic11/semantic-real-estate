import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import {
  getListingCards,
  getListingDetail,
  listingByIdInputSchema,
  listingsListInputSchema
} from "@/server/services/listingsService";

export const listingsRouter = createTRPCRouter({
  list: publicProcedure.input(listingsListInputSchema).query(({ ctx, input }) => {
    return getListingCards(ctx, input);
  }),
  byId: publicProcedure.input(listingByIdInputSchema).query(({ ctx, input }) => {
    return getListingDetail(ctx, input);
  })
});


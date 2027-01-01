import type { IconCategory, LibraryIcon } from "@/types/play-and-learn/icon-library.type";

const toCharacter = (code: string) => String.fromCodePoint(parseInt(code, 16));

/** Reads "name:filled:outlined" entries. The codes belong to the icon font. */
const toIcons = (entries: string): LibraryIcon[] =>
  entries
    .trim()
    .split(/\s+/)
    .map((entry) => {
      const [name, filled, outlined] = entry.split(":");

      return { name, filled: toCharacter(filled), outlined: toCharacter(outlined) };
    });

/**
 * Material icons, the same set as play_learn_icons.dart in the app.
 * A name added here must be added there too.
 */
export const ICON_CATEGORIES: IconCategory[] = [
  {
    id: "dining",
    label: "Dining & Food",
    iconName: "restaurant",
    icons: toIcons(`
      restaurant:f0108:f316 restaurant_menu:f0107:f315 cake:f5fc:ef0f lunch_dining:f89a:f1a8 local_cafe:f866:f175
      delivery_dining:f699:efac fastfood:f736:f049 coffee:f655:ef68 local_bar:f865:f174 liquor:f85c:f16b
      room_service:f0112:f320 local_dining:f869:f178 local_drink:f86a:f179 ramen_dining:f00db:f2e9
      local_pizza:f879:f188 free_breakfast:f7a4:f0b7 emoji_food_beverage:f709:f01c dinner_dining:f6ac:efbf
      bakery_dining:f5a6:eeb9 cookie:f02f2:f05d3 wine_bar:f02c4:f4d2 takeout_dining:f0217:f425 food_bank:f784:f097
      icecream:f80a:f11d dining:f6ab:efbe set_meal:f0153:f361 flatware:f770:f083 smoking_rooms:f019d:f3ab
      soup_kitchen:f0381:f0662 breakfast_dining:f5e0:eef3 brunch_dining:f5ee:ef01 smoke_free:f019c:f3aa
      egg:f0311:f05f2 tapas:f0219:f427 rice_bowl:f010d:f31b no_food:f0010:f21e bento:f5ba:eecd no_meals:f0012:f220
      egg_alt:f0310:f05f1 no_drinks:f000c:f21a kebab_dining:f0341:f0622 vaping_rooms:f06d3:f06ac vape_free:f06d2:f06ab
    `),
  },
  {
    id: "travel",
    label: "Travel & Transit",
    iconName: "train",
    icons: toIcons(`
      local_shipping:f87f:f18e location_on:f884:f193 language:f83f:f14f place:f009e:f2ac public:f00c6:f2d4
      map:f8a0:f1ae explore:f724:f037 directions_car:f6b3:efc6 pin_drop:f009b:f2a9 travel_explore:f0251:f45f
      flight_takeoff:f773:f086 my_location:f8f0:f1fe rocket_launch:f0372:f0653 speed:f01b5:f3c3
      location_city:f881:f190 flight:f772:f085 near_me:f8f8:f206 directions_run:f6b8:efcb
      confirmation_number:f662:ef75 layers:f847:f157 directions_walk:f6bd:efd0 gps_fixed:f7b6:f0c9
      directions_bus:f6b1:efc4 pin:f009c:f2aa person_pin:f006e:f27d cottage:f677:ef8a fmd_good:f77c:f08f
      drive_eta:f6e4:eff7 directions_bike:f6ad:efc0 directions_car_filled:f6b2:efc5 3d_rotation:f4f8:ee0b
      hotel:f7fb:f10e navigation:f8f6:f204 train:f024a:f458 local_gas_station:f86d:f17c local_parking:f876:f185
      person_pin_circle:f006d:f27c airport_shuttle:f54f:ee62 two_wheeler:f025e:f46c route:f0377:f0658
      commute:f65c:ef6f luggage:f899:f1a7 traffic:f0249:f457 directions_boat:f6af:efc2 landscape:f83e:f14e
      agriculture:f541:ee54 hotel_class:f0333:f0614 flight_land:f771:f084 where_to_vote:f02b8:f4c6
      pedal_bike:f0059:f267 360:f4f7:ee0a rocket:f0373:f0654 share_location:f0169:f377 holiday_village:f7f1:f104
      anchor:f562:ee75 location_searching:f885:f194 toll:f0242:f450 time_to_leave:f0234:f442 local_airport:f863:f172
      add_location_alt:f531:ee44 airplane_ticket:f54b:ee5e local_taxi:f880:f18f trip_origin:f0255:f463
      directions_bus_filled:f6b0:efc3 hail:f7cb:f0de vpn_lock:f029d:f4ab add_location:f532:ee45
      not_listed_location:f001e:f22c card_travel:f61c:ef2f emoji_transportation:f70e:f021 terrain:f021d:f42b
      assistant_direction:f589:ee9c fmd_bad:f77b:f08e airplanemode_active:f54c:ee5f departure_board:f69a:efad
      ev_station:f718:f02b add_road:f536:ee4a electric_car:f6ff:f012 local_see:f87e:f18d car_rental:f618:ef2b
      stairs:f01cd:f3db layers_clear:f846:f156 edit_location:f6f7:f00a gps_not_fixed:f7b7:f0ca location_off:f883:f192
      airline_seat_recline_normal:f54a:ee5d edit_location_alt:f6f6:f009 edit_road:f6fa:f00e car_repair:f619:ef2c
      elevator:f704:f017 public_off:f00c5:f2d3 wrong_location:f02ca:f4d8 moped:f8d8:f1e6 signpost:f037f:f0660
      directions_boat_filled:f6ae:efc1 cabin:f5f9:ef0c tram:f024b:f459 taxi_alert:f021c:f42a rv_hookup:f0120:f32e
      subway:f01f0:f3fe transit_enterexit:f024f:f45d connecting_airports:f02ee:f05cf directions_transit:f6bc:efcf
      electric_bike:f6fe:f011 airline_seat_recline_extra:f549:ee5c local_hotel:f870:f17f bus_alert:f5f6:ef09
      electric_scooter:f702:f015 mode_of_travel:f0353:f0634 car_crash:f07eb:f06e3 local_car_wash:f867:f176
      sensor_occupied:f0819:f0711 explore_off:f723:f036 south_america:f0382:f0663 wheelchair_pickup:f02b7:f4c5
      gps_off:f7b8:f0cb pin_invoke:f0362:f0643 streetview:f01e5:f3f3 directions_subway:f6ba:efcd
      compass_calibration:f65f:ef72 electric_rickshaw:f701:f014 airline_stops:f02d5:f05b6 pin_end:f0361:f0642
      no_crash:f080c:f0704 airplanemode_inactive:f54d:ee60 directions_railway:f6b6:efca escalator:f714:f027
      local_play:f87a:f189 railway_alert:f00da:f2e8 airline_seat_individual_suite:f545:ee58 electric_moped:f700:f013
      airlines:f02d6:f05b7 airline_seat_flat:f544:ee57 tire_repair:f06d1:f06aa bike_scooter:f5bb:eece
      minor_crash:f0805:f06fd near_me_disabled:f8f7:f205 fire_truck:f07fa:f06f2 location_disabled:f882:f191
      directions_transit_filled:f6bb:efce no_luggage:f0011:f21f emergency_share:f07f7:f06ef no_transfer:f0017:f225
      flight_class:f031d:f05fe directions_subway_filled:f6b9:efcc directions_railway_filled:f6b5:efc9
      airline_seat_flat_angled:f543:ee56 dirty_lens:f6be:efd1 airline_seat_legroom_normal:f547:ee5a
      directions_off:f6b4:efc7 remove_road:f0813:f070b airline_seat_legroom_extra:f546:ee59 motorcycle:f8e2:f1f0
      airline_seat_legroom_reduced:f548:ee5b
    `),
  },
  {
    id: "civic",
    label: "Civic & Docs",
    iconName: "gavel",
    icons: toIcons(`
      edit:f6fb:f00d email:f705:f018 description:f69b:efae lock:f889:f197 file_download:f748:f05b
      help_outline:f7e4:f0f7 fingerprint:f762:f075 list:f85e:f16d content_copy:f66c:ef7f send:f0147:f355
      help:f7e5:f0f8 task_alt:f021a:f428 article:f580:ee93 file_upload:f74a:f05d perm_identity:f0063:f271
      mail:f89c:f1aa assignment:f587:ee98 fact_check:f732:f045 link:f85a:f169 folder:f77e:f091 view_list:f028a:f498
      mail_outline:f89b:f1a9 admin_panel_settings:f540:ee53 picture_as_pdf:f0096:f2a4 lock_open:f887:f196
      badge:f5a5:eeb8 edit_note:f030f:f05f0 format_list_bulleted:f792:f0a5 list_alt:f85d:f16c attach_file:f58e:eea1
      note_add:f0020:f22e vpn_key:f029c:f4aa upload_file:f026a:f478 apartment:f567:ee7a task:f021b:f429
      manage_search:f89f:f1ad summarize:f01f1:f3ff feed:f73b:f04e post_add:f00b4:f2c2 assignment_ind:f583:ee96
      alternate_email:f55f:ee72 checklist:f637:ef4a password:f0050:f25e view_in_ar:f0289:f497
      assignment_turned_in:f588:ee9b how_to_reg:f804:f117 security:f013e:f34c folder_open:f77d:f090
      content_paste:f66f:ef82 text_snippet:f0226:f434 request_quote:f0104:f312 space_dashboard:f01af:f3bd
      contact_page:f667:ef7a gavel:f7ad:f0c0 edit_calendar:f030e:f05ef file_copy:f745:f058 contact_mail:f666:ef79
      shield:f016b:f379 insert_drive_file:f81b:f12d help_center:f7e3:f0f6 drive_file_rename_outline:f6e6:eff9
      rule:f011d:f32b format_quote:f796:f0a9 archive:f56f:ee82 history_edu:f7ee:f101 find_in_page:f760:f073
      source:f01a9:f3b7 sticky_note_2:f01da:f3e8 key:f0343:f0624 attachment:f590:eea3 format_list_numbered:f793:f0a6
      view_headline:f0288:f496 policy:f00ae:f2bc table_chart:f020f:f41d border_color:f5d6:eee9 table_view:f0211:f41f
      subject:f01eb:f3f9 privacy_tip:f00c2:f2d0 local_library:f872:f181 corporate_fare:f676:ef89 newspaper:f0358:f0639
      view_module:f028b:f499 toc:f023e:f44c download_for_offline:f6de:eff1 perm_media:f0064:f272 gpp_good:f7b4:f0c7
      perm_contact_calendar:f0060:f26e notes:f0023:f231 create_new_folder:f679:ef8c file_present:f749:f05c
      mark_email_read:f8a7:f1b5 domain:f6d0:efe3 inbox:f813:f126 link_off:f859:f168 checklist_rtl:f638:ef4b
      text_fields:f021e:f42c table_rows:f0210:f41e format_bold:f789:f09c drafts:f6e1:eff4 title:f023d:f44b
      draw:f030c:f05ed insert_chart_outlined:f818:f12b note_alt:f0021:f22f view_column:f0284:f492 segment:f0142:f350
      document_scanner:f6ce:efe1 folder_shared:f77f:f092 schedule_send:f012c:f33a markunread:f8aa:f1b8
      view_agenda:f0281:f48f mark_email_unread:f8a8:f1b6 functions:f7a7:f0ba local_post_office:f87c:f18b
      insert_link:f81e:f130 horizontal_rule:f7f8:f10b insert_invitation:f81d:f12f view_week:f028f:f49d
      topic:f0244:f452 format_align_left:f787:f09a format_color_fill:f78b:f09e format_italic:f790:f0a3
      approval:f56c:ee7f copy_all:f673:ef86 assignment_return:f585:ee99 plagiarism:f009f:f2ad mark_as_unread:f8a4:f1b2
      assignment_late:f584:ee97 move_to_inbox:f8e4:f1f2 content_paste_search:f02f0:f05d1 gpp_maybe:f7b5:f0c8
      file_open:f0318:f05f9 all_inbox:f55b:ee6e view_carousel:f0283:f491 view_quilt:f028c:f49a edit_off:f6f9:f00c
      drive_file_move:f6e5:eff8 lock_reset:f034d:f062e unarchive:f0260:f46e note:f0022:f230 view_sidebar:f028d:f49b
      format_size:f798:f0ab 3p:f4fd:ee10 lock_clock:f886:f195 vertical_align_bottom:f0270:f47e
      vertical_split:f0274:f482 format_underlined:f79c:f0af drive_folder_upload:f6e7:effa gpp_bad:f7b3:f0c6
      file_download_done:f746:f059 request_page:f0103:f311 vertical_align_top:f0272:f480 dynamic_form:f6ed:f000
      view_stream:f028e:f49c markunread_mailbox:f8a9:f1b7 text_format:f021f:f42d assured_workload:f02dd:f05be
      cases:f61e:ef31 format_align_center:f785:f098 outbox:f0039:f247 folder_special:f780:f093 format_paint:f795:f0a8
      assignment_returned:f586:ee9a legend_toggle:f84b:f15b enhanced_encryption:f710:f023 how_to_vote:f805:f118
      attach_email:f58d:eea0 format_color_text:f78d:f0a0 spellcheck:f01b6:f3c4 format_align_right:f788:f09b
      view_timeline:f03b0:f0691 manage_history:f0803:f06fb format_list_numbered_rtl:f794:f0a7 view_comfy:f0285:f493
      domain_verification:f6d1:efe4 format_align_justify:f786:f099 folder_copy:f031e:f05ff folder_zip:f0321:f0602
      view_day:f0287:f495 rule_folder:f011c:f32a line_weight:f857:f166 content_paste_go:f02ef:f05d0
      horizontal_split:f7f9:f10c send_to_mobile:f0148:f356 send_and_archive:f0146:f354 edit_notifications:f6f8:f00b
      format_shapes:f797:f0aa difference:f0307:f05e8 view_compact:f0286:f494 pages:f003e:f24c
      edit_attributes:f6f5:f008 snippet_folder:f01a0:f3ae perm_data_setting:f0061:f26f perm_scan_wifi:f0066:f274
      format_indent_increase:f78f:f0a2 short_text:f0172:f380 crisis_alert:f07ec:f06e4
      perm_device_information:f0062:f270 domain_add:f030b:f05ec line_style:f856:f165 format_color_reset:f78c:f09f
      vertical_align_center:f0271:f47f align_horizontal_left:f556:ee69 content_paste_off:f66e:ef81
      file_download_off:f747:f05a lock_person:f0800:f06f8 no_encryption:f000e:f21c border_all:f5d3:eee6
      view_array:f0282:f490 text_increase:f039e:f067f folder_delete:f031f:f0600 format_indent_decrease:f78e:f0a1
      domain_disabled:f6cf:efe2 view_kanban:f03af:f0690 drive_file_move_rtl:f030d:f05ee format_clear:f78a:f09d
      space_bar:f01ae:f3bc format_line_spacing:f791:f0a4 text_rotate_vertical:f0221:f42f
      horizontal_distribute:f7f7:f10a align_vertical_bottom:f558:ee6b text_rotation_none:f0225:f433
      align_horizontal_center:f555:ee68 vertical_distribute:f0273:f481 align_horizontal_right:f557:ee6a
      view_cozy:f03ae:f068f perm_camera_mic:f005f:f26d format_strikethrough:f799:f0ac superscript:f01f2:f400
      no_encryption_gmailerrorred:f000d:f21b mail_lock:f0802:f06fa rtt:f011b:f329 send_time_extension:f037b:f065c
      folder_off:f0320:f0601 wrap_text:f02c9:f4d7 view_comfy_alt:f03ac:f068d align_vertical_top:f55a:ee6d
      text_decrease:f039d:f067e border_clear:f5d5:eee8 align_vertical_center:f559:ee6c subscript:f01ec:f3fa
      text_rotate_up:f0220:f42e text_rotation_angledown:f0222:f430 view_compact_alt:f03ad:f068e
      text_rotation_angleup:f0223:f431 text_rotation_down:f0224:f432 line_axis:f034c:f062d border_style:f5dc:eeef
      key_off:f0342:f0623 border_outer:f5da:eeed insert_page_break:f0337:f0618 vpn_key_off:f03b1:f0692
      border_inner:f5d8:eeeb border_left:f5d9:eeec border_bottom:f5d4:eee7 format_textdirection_l_to_r:f79a:f0ad
      border_vertical:f5de:eef1 border_horizontal:f5d7:eeea border_top:f5dd:eef0 format_textdirection_r_to_l:f79b:f0ae
      border_right:f5db:eeee format_overline:f0325:f0606
    `),
  },
  {
    id: "shopping",
    label: "Shopping & Money",
    iconName: "shopping_bag",
    icons: toIcons(`
      shopping_cart:f0171:f37f paid:f0040:f24e shopping_bag:f016f:f37d credit_card:f67c:ef8f account_balance:f51f:ee32
      attach_money:f58f:eea2 payments:f0058:f266 account_balance_wallet:f520:ee33 store:f01e0:f3ee
      watch_later:f02a3:f4b1 receipt_long:f00e1:f2ef inventory_2:f822:f134 local_offer:f875:f184 inventory:f823:f135
      savings:f0128:f336 add_shopping_cart:f538:ee4b receipt:f00e2:f2f0 storefront:f01e1:f3ef
      qr_code_scanner:f00cc:f2da monetization_on:f8cf:f1dd shopping_basket:f0170:f37e payment:f0057:f265
      leaderboard:f848:f158 card_giftcard:f61a:ef2d sell:f0145:f353 qr_code:f00cb:f2d9 qr_code_2:f00ca:f2d8
      local_mall:f873:f182 show_chart:f0174:f382 handshake:f06cb:f06a4 credit_score:f67d:ef90 redeem:f00e6:f2f4
      currency_exchange:f02f5:f05d6 euro_symbol:f717:f02a euro:f716:f029 price_check:f00be:f2cc local_atm:f864:f173
      point_of_sale:f00ad:f2bb card_membership:f61b:ef2e price_change:f00bd:f2cb ballot:f5a8:eebb
      local_grocery_store:f86e:f17d production_quantity_limits:f00c3:f2d1 money:f8d2:f1e0
      shopping_cart_checkout:f037e:f065f add_business:f52a:ee3d currency_rupee:f02fa:f05db balance:f02e0:f05c1
      shop:f016d:f37b contactless:f66a:ef7d remove_shopping_cart:f00f2:f300 money_off:f8d1:f1df discount:f06ca:f06a3
      add_card:f02d1:f05b2 watch:f02a4:f4b2 wallet:f082c:f0724 restore_page:f010a:f319 credit_card_off:f67b:ef8e
      store_mall_directory:f01df:f3ed currency_yen:f02fb:f05dc currency_bitcoin:f06c9:f054a shop_two:f016e:f37c
      local_convenience_store:f868:f177 money_off_csred:f8d0:f1de currency_pound:f02f8:f05d9 atm:f58c:ee9f
      shop_2:f016c:f37a candlestick_chart:f02e4:f05c5 currency_ruble:f02f9:f05da currency_yuan:f02fc:f05dd
      currency_lira:f02f7:f05d8 currency_franc:f02f6:f05d7 watch_off:f03b3:f0694
    `),
  },
  {
    id: "health",
    label: "Health & Care",
    iconName: "medical_services",
    icons: toIcons(`
      psychology:f00c4:f2d2 volunteer_activism:f029b:f4a9 health_and_safety:f7df:f0f2 fitness_center:f767:f07a
      accessibility:f51c:ee2f science:f012f:f33d accessibility_new:f51b:ee2e medical_services:f8b0:f1be
      dangerous:f68b:ef9e local_hospital:f86f:f17e self_improvement:f0144:f352 medication:f8b1:f1bf
      coronavirus:f675:ef88 content_cut:f66d:ef80 accessible:f51e:ee31 biotech:f5bc:eecf female:f73d:f050
      monitor_heart:f0354:f0635 male:f89d:f1ab child_care:f63c:ef4f masks:f8ab:f1b9 vaccines:f03aa:f068b
      emergency:f0313:f05f4 pool:f00b1:f2bf hearing:f7e1:f0f4 healing:f7de:f0f1 pregnant_woman:f00ba:f2c8
      monitor_weight:f8d4:f1e2 accessible_forward:f51d:ee30 sick:f0179:f387 heart_broken:f032e:f060f
      bloodtype:f5bf:eed2 personal_injury:f0073:f281 scale:f037a:f065b transgender:f024e:f45c
      psychology_alt:f0893:f08b1 local_pharmacy:f877:f186 clean_hands:f642:ef55 medical_information:f0804:f06fc
      sanitizer:f0123:f331 run_circle:f011e:f32c safety_divider:f0121:f32f shield_moon:f037c:f065d
      safety_check:f0816:f070e contact_emergency:f0880:f089e medication_liquid:f0351:f0632 hearing_disabled:f7e0:f0f3
      not_accessible:f001c:f22a sign_language:f081b:f0713 sos:f081f:f0717 assist_walker:f087e:f089c blind:f087f:f089d
      no_stroller:f0016:f224 face_unlock:f730:f043
    `),
  },
  {
    id: "work",
    label: "Work & Study",
    iconName: "work",
    icons: toIcons(`
      schedule:f012b:f339 dashboard:f68e:efa1 event:f71c:f02f calendar_today:f5fe:ef11 date_range:f692:efa5
      school:f012e:f33c lightbulb:f855:f164 history:f7ef:f102 calendar_month:f06c8:f051f business:f5f8:ef0b
      menu_book:f8b4:f1c2 tune:f0258:f466 work:f02c7:f4d5 analytics:f561:ee74 today:f023f:f44d insights:f820:f132
      engineering:f70f:f022 mode_edit:f8ca:f1d8 timer:f023c:f44a pending_actions:f005a:f268 pending:f005b:f269
      assessment:f582:ee95 event_available:f719:f02c auto_stories:f59c:eeaf calculate:f5fd:ef10 bar_chart:f5a9:eebc
      create:f67a:ef8d published_with_changes:f00c8:f2d6 timeline:f0236:f444 library_books:f850:f160
      work_outline:f02c6:f4d4 book:f5cc:eedf precision_manufacturing:f00b9:f2c7 hourglass_empty:f7fe:f111
      business_center:f5f7:ef0a query_stats:f00ce:f2dc dashboard_customize:f68d:efa0 meeting_room:f8b2:f1c0
      track_changes:f0248:f456 grading:f7bb:f0ce query_builder:f00cd:f2db build_circle:f5f2:ef05
      hourglass_bottom:f7fc:f10f design_services:f69c:efaf hourglass_top:f800:f113 poll:f00af:f2bd
      book_online:f5cb:eede library_add:f84f:f15f straighten:f01e3:f3f1 integration_instructions:f821:f133
      auto_graph:f59b:eeae publish:f00c7:f2d5 class:f641:ef54 access_time:f51a:ee2d event_busy:f71a:f02d
      model_training:f8ce:f1dc factory:f0316:f05f7 mode:f8cc:f1da more_time:f8db:f1e9 calendar_view_month:f600:ef13
      stacked_bar_chart:f01cb:f3d9 square_foot:f01ca:f3d8 architecture:f56e:ee81 workspaces:f02c8:f4d6
      warehouse:f03b2:f0693 history_toggle_off:f7f0:f103 mode_edit_outline:f8c9:f1d7 library_add_check:f84e:f15e
      hourglass_full:f7ff:f112 stacked_line_chart:f01cc:f3da cast_for_education:f621:ef34 data_exploration:f02fe:f05df
      bubble_chart:f5f0:ef03 schema:f012d:f33b calendar_view_week:f601:ef14 work_history:f0833:f072b
      auto_delete:f597:eeaa access_time_filled:f519:ee2c area_chart:f02da:f05bb calendar_view_day:f5ff:ef12
      free_cancellation:f0327:f0608 event_repeat:f0314:f05f5 scatter_plot:f012a:f338 foundation:f7a3:f0b6
      tag_faces:f0215:f423 switch_access_shortcut:f0394:f0675 dataset:f07f1:f06e9 auto_mode:f07df:f06d7
      pivot_table_chart:f009d:f2ab switch_access_shortcut_add:f0393:f0674 hourglass_disabled:f7fd:f110
      pie_chart_outline:f0099:f2a7 timer_off:f023b:f449 work_off:f02c5:f4d3 ssid_chart:f0386:f0667
      multiline_chart:f8ea:f1f8 data_thresholding:f0300:f05e1 commit:f02ec:f05cd punch_clock:f036a:f064b
      explicit:f722:f035 browse_gallery:f06c7:f03bc switch_camera:f0200:f40e dataset_linked:f07f0:f06e8
      timer_10:f0237:f445 timer_3:f0239:f447
    `),
  },
  {
    id: "home",
    label: "Home & Daily",
    iconName: "home",
    icons: toIcons(`
      home:f7f5:f107 build:f5f3:ef06 construction:f665:ef78 alarm:f553:ee66 maps_home_work:f8a1:f1af
      handyman:f7cc:f0df thermostat:f022c:f43a house:f801:f114 home_work:f7f6:f109 chair:f62a:ef3d
      cleaning_services:f643:ef56 home_repair_service:f7f4:f108 recycling:f0370:f0651 bed:f5b4:eec7
      checkroom:f639:ef4c other_houses:f0036:f244 alarm_on:f552:ee65 real_estate_agent:f00e0:f2ee shower:f0175:f383
      compost:f02ed:f05ce kitchen:f837:f149 highlight_alt:f7ea:f0fd king_bed:f836:f148 device_thermostat:f6a5:efb8
      roofing:f010f:f31d event_seat:f71d:f030 local_laundry_service:f871:f180 electric_bolt:f07f4:f06ec
      sensor_door:f0149:f357 mode_night:f8cb:f1d9 bathtub:f5ac:eebf weekend:f02b4:f4c2 child_friendly:f63d:ef50
      light:f853:f163 door_front:f6d8:efeb garage:f7ac:f0bf outlet:f003b:f249 noise_control_off:f080e:f0706
      alarm_add:f550:ee63 outdoor_grill:f003a:f248 deck:f693:efa6 bedtime:f5b8:eecb flashlight_on:f76f:f082
      highlight:f7ec:f0ff fireplace:f764:f077 gite:f7b1:f0c4 hardware:f7cd:f0e0 villa:f0291:f49f
      night_shelter:f0004:f212 plumbing:f00aa:f2b8 coffee_maker:f654:ef67 table_restaurant:f0398:f0679
      backpack:f5a1:eeb4 blender:f5bd:eed0 eject:f6fc:f00f dry_cleaning:f6e8:effb alarm_off:f551:ee64
      bedroom_parent:f5b7:eeca bedroom_baby:f5b5:eec8 camera_indoor:f60e:ef21 sensor_window:f014a:f358
      mode_standby:f8cd:f1db remember_me:f00ea:f2f8 bathroom:f5ab:eebe door_sliding:f6d9:efec wash:f02a2:f4b0
      single_bed:f018f:f39d chair_alt:f629:ef3c house_siding:f802:f115 camera_outdoor:f60f:ef22 hot_tub:f7fa:f10d
      door_back:f6d7:efea snooze:f01a1:f3af countertops:f678:ef8b living:f861:f170 fire_extinguisher:f763:f076
      doorbell:f6da:efed carpenter:f61d:ef30 charging_station:f62e:ef41 baby_changing_station:f5a0:eeb3
      table_bar:f0397:f0678 bedroom_child:f5b6:eec9 soap:f01a5:f3b3 access_alarm:f517:ee2a thermostat_auto:f022b:f439
      hvac:f808:f11b access_alarms:f518:ee2b fence:f73e:f051 oil_barrel:f080f:f0707 balcony:f5a7:eeba
      houseboat:f803:f116 noise_aware:f080d:f0705 add_to_home_screen:f53b:ee4e flashlight_off:f76e:f081
      electric_meter:f07f5:f06ed heat_pump:f07fd:f06f5 iron:f827:f139 bungalow:f5f4:ef07 crib:f67e:ef91
      chalet:f62b:ef3e gas_meter:f07fc:f06f4 add_home_work:f07de:f06d6 add_home:f07dd:f06d5 dry:f6e9:effc
      stroller:f01e7:f3f5 propane_tank:f0812:f070a add_alarm:f527:ee3a mode_fan_off:f0806:f06fe
      roller_shades:f0815:f070d propane:f0811:f0709 no_backpack:f000a:f218 blinds:f07e8:f06e0 desk:f07f2:f06ea
      curtains:f07ee:f06e6 roller_shades_closed:f0814:f070c broadcast_on_home:f07e9:f06e1 blinds_closed:f07e7:f06df
      vertical_shades_closed:f0829:f0721 curtains_closed:f07ed:f06e5 bedtime_off:f02e1:f05c2
      nest_cam_wired_stand:f0807:f06ff vertical_shades:f082a:f0722 fire_hydrant_alt:f07f9:f06f1
    `),
  },
  {
    id: "culture",
    label: "Culture & Art",
    iconName: "museum",
    icons: toIcons(`
      photo_camera:f008d:f29b image:f80d:f120 emoji_events:f707:f01a auto_awesome:f596:eea9 collections:f657:ef6a
      add_a_photo:f526:ee39 palette:f0041:f24f sports_esports:f01bc:f3ca music_note:f8ed:f1fb military_tech:f8bf:f1cd
      movie:f8e7:f1f5 add_photo_alternate:f534:ee48 playlist_add:f00a8:f2b6 brush:f5ef:ef02 celebration:f625:ef38
      auto_fix_high:f598:eeab local_activity:f862:f171 playlist_add_check:f00a7:f2b5 ondemand_video:f002e:f23c
      sports_soccer:f01c7:f3d5 photo_library:f008f:f29d camera_alt:f60b:ef1e camera:f612:ef23 insert_photo:f81f:f131
      portrait:f00b3:f2c1 theaters:f022a:f438 color_lens:f658:ef6b hiking:f7ed:f100 sports_score:f01c6:f3d4
      timelapse:f0235:f443 addchart:f53e:ee51 library_music:f851:f161 slideshow:f0195:f3a3 recent_actors:f00e3:f2f1
      collections_bookmark:f656:ef69 casino:f61f:ef32 queue_music:f00d0:f2de compare:f65e:ef71 cameraswitch:f613:ef26
      sailing:f0122:f330 album:f554:ee67 image_search:f80e:f121 sports_basketball:f01ba:f3c8 playlist_play:f00a9:f2b7
      camera_enhance:f60c:ef1f face_retouching_natural:f72d:f041 queue:f00d2:f2df auto_awesome_motion:f595:eea8
      games:f7ab:f0be theater_comedy:f0229:f437 crop:f689:ef9a sports_bar:f01b8:f3c6 broken_image:f5ec:eeff
      branding_watermark:f5df:eef2 add_to_drive:f53a:ee4d sports_kabaddi:f01c1:f3cf sports:f01c4:f3d2
      filter_none:f75c:f06f colorize:f659:ef6c auto_fix_normal:f599:eeac dehaze:f694:efa7
      filter_center_focus:f757:f06a crop_original:f686:ef99 photo:f0090:f29e rowing:f0118:f326
      sports_tennis:f01c8:f3d6 flash_off:f76c:f07f auto_awesome_mosaic:f594:eea7 museum:f8ec:f1fa
      image_not_supported:f80c:f11f nightlife:f0005:f213 loupe:f894:f1a2 high_quality:f7e9:f0fc filter_1:f74b:f05e
      piano:f0095:f2a3 sports_motorsports:f01c3:f3d1 golf_course:f7b2:f0c5 add_chart:f52b:ee3e
      featured_play_list:f739:f04c surfing:f01f7:f405 add_to_photos:f53c:ee4f picture_in_picture:f0098:f2a6
      festival:f73f:f052 sports_handball:f01bf:f3cd sports_baseball:f01b9:f3c7 playlist_add_check_circle:f0365:f0646
      movie_creation:f8e5:f1f3 animation:f564:ee77 lens_blur:f84c:f15c toys:f0247:f455 movie_filter:f8e6:f1f4
      panorama:f0048:f254 playlist_remove:f0367:f0648 no_photography:f0014:f222 attractions:f591:eea4
      sports_volleyball:f01c9:f3d7 church:f02e7:f05c8 filter:f75d:f070 leak_add:f849:f159 sports_football:f01bd:f3cb
      slow_motion_video:f0196:f3a4 add_to_queue:f53d:ee50 downhill_skiing:f6dc:efef
      photo_size_select_actual:f0091:f29f picture_in_picture_alt:f0097:f2a5 kayaking:f829:f13b local_movies:f874:f183
      motion_photos_on:f8df:f1ed skateboarding:f0191:f39f photo_camera_front:f008c:f29a hd:f7ce:f0e1
      assistant_photo:f58a:ee9e web_stories:f0899:f08b7 sports_martial_arts:f0384:f0665 hdr_auto:f7cf:f0e2
      sports_cricket:f01bb:f3c9 music_off:f8ee:f1fc crop_16_9:f67f:ef92 sports_mma:f01c2:f3d0 audio_file:f02de:f05bf
      filter_2:f74c:f05f filter_tilt_shift:f75e:f071 sports_gymnastics:f06d0:f06a9 shutter_speed:f0178:f386
      photo_album:f008a:f298 nordic_walking:f0018:f226 featured_video:f73a:f04d sports_golf:f01be:f3cc
      linked_camera:f85b:f16a photo_filter:f008e:f29c hdr_strong:f7d7:f0ea playlist_add_circle:f0366:f0647
      music_video:f8ef:f1fd stadium:f0387:f0668 paragliding:f004d:f25b crop_portrait:f687:ef9b flash_auto:f76b:f07e
      castle:f02e5:f05c6 party_mode:f004f:f25d motion_photos_auto:f8dd:f1eb crop_7_5:f682:ef95 6_ft_apart:f509:ee1c
      iso:f828:f13a snowboarding:f01a2:f3b0 art_track:f57f:ee92 photo_size_select_small:f0093:f2a1
      kitesurfing:f838:f14a filter_3:f74d:f060 imagesearch_roller:f80f:f122 photo_size_select_large:f0092:f2a0
      crop_rotate:f688:ef9c snowshoeing:f01a4:f3b2 camera_front:f60d:ef20 crop_5_4:f681:ef94 mosque:f0355:f0636
      sports_hockey:f01c0:f3ce ice_skating:f809:f11c sports_rugby:f01c5:f3d3 filter_frames:f759:f06c
      camera_roll:f611:ef25 sledding:f0194:f3a2 crop_3_2:f680:ef93 crop_landscape:f685:ef98 filter_b_and_w:f756:f069
      remove_from_queue:f00ee:f2fc photo_camera_back:f008b:f299 auto_fix_off:f59a:eead lyrics:f0801:f06f9
      motion_photos_paused:f8e1:f1ef monochrome_photos:f8d5:f1e3 face_retouching_off:f72e:f042 snowmobile:f01a3:f3b1
      panorama_photosphere:f0046:f255 leak_remove:f84a:f15a fort:f0326:f0607 temple_buddhist:f039a:f067b
      motion_photos_off:f8de:f1ec motion_photos_pause:f8e0:f1ee scuba_diving:f06cf:f06a8 vignette:f0290:f49e
      hdr_on:f7d4:f0e7 panorama_horizontal:f0044:f252 image_aspect_ratio:f80b:f11e repartition:f0894:f08b2
      camera_rear:f610:ef24 piano_off:f0094:f2a2 temple_hindu:f039b:f067c synagogue:f0395:f0676
      roller_skating:f06cd:f06a6 panorama_wide_angle:f004b:f259 panorama_vertical:f0049:f257
    `),
  },
  {
    id: "tech",
    label: "Tech & Media",
    iconName: "smartphone",
    icons: toIcons(`
      settings:f0164:f36e print:f00c0:f2ce videocam:f027e:f48c phone_iphone:f007f:f28d mic:f8bd:f1cb
      volume_up:f029a:f4a8 update:f0268:f476 code:f653:ef66 power_settings_new:f00b8:f2c6 wifi:f02bf:f4cc
      smartphone:f019b:f3a9 cloud_upload:f651:ef64 computer:f661:ef74 dns:f6c1:efd4 volume_off:f0299:f4a7
      signal_cellular_alt:f017c:f38a devices:f6a8:efbb settings_suggest:f0165:f373 cloud_download:f64d:ef60
      desktop_windows:f69f:efb2 widgets:f02b9:f4c7 storage:f01de:f3ec smart_display:f0198:f3a6 ads_click:f02d4:f05b5
      settings_applications:f0155:f363 phone_android:f0078:f286 sensors:f014c:f35a battery_full:f5af:eec2
      smart_toy:f019a:f3a8 laptop:f842:f152 app_registration:f56a:ee7d equalizer:f711:f024 https:f807:f11a
      live_tv:f860:f16f api:f568:ee7b memory:f8b3:f1c1 web:f02b3:f4c1 video_library:f027a:f488
      settings_phone:f0161:f370 headphones:f7da:f0ed backup:f5a3:eeb6 keyboard:f833:f144 rss_feed:f0119:f327
      headset_mic:f7db:f0ee wysiwyg:f02cb:f4d9 battery_charging_full:f5ae:eec1 tv:f025d:f46b mic_off:f8bc:f1ca
      upgrade:f0269:f477 tungsten:f0259:f467 hub:f0335:f0616 subscriptions:f01ed:f3fb wifi_off:f02bd:f4cb
      volume_mute:f0298:f4a6 video_call:f0276:f484 offline_bolt:f002b:f239 settings_accessibility:f0154:f362
      local_phone:f878:f187 aspect_ratio:f581:ee94 bluetooth:f5c4:eed7 graphic_eq:f7bd:f0d0 dvr:f6eb:effe
      cloud_done:f64c:ef5f settings_ethernet:f015a:f368 important_devices:f812:f125 podcasts:f00ac:f2ba
      unpublished:f0264:f472 system_update_alt:f020b:f419 mouse:f8e3:f1f1 mic_none:f8bb:f1c9
      video_camera_front:f0278:f486 developer_board:f6a2:efb5 electrical_services:f703:f016 keyboard_voice:f835:f147
      youtube_searched_for:f02cd:f4db volume_down:f0297:f4a5 power:f00b7:f2c5 router:f0117:f325 dialpad:f6aa:efbd
      download_done:f6dd:eff0 settings_input_antenna:f015b:f369 cloud_off:f64e:ef61 videocam_off:f027d:f48b
      turned_in:f025b:f469 stream:f01e4:f3f2 videogame_asset:f0280:f48e terminal:f039c:f067d
      settings_input_component:f015c:f36a web_asset:f02b2:f4c0 phone_enabled:f007c:f28a settings_remote:f0163:f372
      mediation:f8af:f1bd fit_screen:f766:f079 cable:f5fa:ef0d device_hub:f6a4:efb7 turned_in_not:f025a:f468
      subtitles:f01ef:f3fd radar:f00d6:f2e4 shortcut:f0173:f381 settings_voice:f0167:f375 online_prediction:f002f:f23d
      headset:f7dd:f0f0 laptop_mac:f841:f151 wallpaper:f029f:f4ad cloud_sync:f02e8:f05c9 data_usage:f691:efa4
      cast:f622:ef35 radio:f00d9:f2e7 local_printshop:f87d:f18c screen_share:f0136:f344 smart_button:f0197:f3a5
      signal_wifi_4_bar:f0185:f393 desktop_mac:f69e:efb1 settings_power:f0162:f371 developer_mode:f6a3:efb6
      running_with_errors:f011f:f32d tablet_mac:f0213:f421 devices_other:f6a7:efba fax:f0317:f05f8
      wifi_tethering:f02c2:f4d0 offline_pin:f002c:f23a lan:f034b:f062c battery_std:f5b1:eec4
      generating_tokens:f0329:f060a http:f806:f119 backup_table:f5a4:eeb7 display_settings:f030a:f05eb
      settings_brightness:f0158:f366 data_object:f02ff:f05e0 app_settings_alt:f56b:ee7e keyboard_tab:f834:f146
      wifi_protected_setup:f02be:f4cd monitor:f8d3:f1e1 laptop_chromebook:f840:f150 signal_cellular_4_bar:f017b:f389
      settings_overscan:f0160:f36f phonelink:f0088:f295 satellite_alt:f0378:f0659 closed_caption:f64a:ef5d
      splitscreen:f01b7:f3c5 network_wifi:f8fe:f20c network_check:f8fc:f20a sim_card_download:f018d:f39b
      pix:f0364:f0645 video_settings:f027b:f489 gif:f7b0:f0c3 settings_input_composite:f015d:f36b
      mobile_friendly:f8c4:f1d2 usb:f026d:f47b phonelink_ring:f0087:f296 power_off:f00b6:f2c4 battery_alert:f5ad:eec0
      speaker:f01b4:f3c1 stay_current_portrait:f01d7:f3e5 system_update:f020c:f41a code_off:f652:ef65
      personal_video:f0074:f282 cloud_circle:f64b:ef5e screen_search_desktop:f0135:f343 gamepad:f7aa:f0bd
      cell_tower:f02e6:f05c7 settings_bluetooth:f0157:f365 sim_card:f018e:f39c screen_rotation:f0134:f342
      signal_wifi_statusbar_4_bar:f0189:f397 phonelink_lock:f0085:f293
      signal_wifi_statusbar_connected_no_internet_4:f018a:f398 microwave:f8be:f1cc phone_disabled:f007b:f289
      keyboard_alt:f82a:f13c gif_box:f032a:f060b system_security_update_good:f0208:f416 vibration:f0275:f483
      bluetooth_connected:f5c1:eed4 battery_5_bar:f07e5:f06dd phonelink_setup:f0089:f297
      settings_input_hdmi:f015e:f36c connected_tv:f664:ef77 nfc:f0003:f211 video_camera_back:f0277:f485
      sensors_off:f014b:f359 app_shortcut:f02d7:f05b8 app_blocking:f569:ee7c settings_cell:f0159:f367
      pattern:f0051:f25f tablet_android:f0212:f420 laptop_windows:f843:f153 airplay:f54e:ee61
      stay_primary_portrait:f01d9:f3e7 cast_connected:f620:ef33 satellite:f0124:f332 update_disabled:f0267:f475
      battery_saver:f5b0:eec3 subtitles_off:f01ee:f3fc install_desktop:f0338:f0619 browser_updated:f02e3:f05c4
      mic_external_on:f8ba:f1c8 private_connectivity:f0369:f064a apps_outage:f02d9:f05ba device_unknown:f6a6:efb9
      tap_and_play:f0218:f426 bluetooth_searching:f5c5:eed8 signal_wifi_0_bar:f0183:f391 ad_units:f524:ee37
      battery_4_bar:f07e4:f06dc bluetooth_disabled:f5c2:eed5 battery_0_bar:f07e0:f06d8 closed_caption_off:f649:ef5c
      mobiledata_off:f8c7:f1d5 network_cell:f8fb:f209 offline_share:f002d:f23b sd_card:f0139:f347
      screenshot:f0137:f345 settings_input_svideo:f015f:f36d keyboard_hide:f831:f143 mobile_screen_share:f8c6:f1d4
      security_update_good:f013f:f34d phonelink_erase:f0084:f292 battery_unknown:f5b2:eec5 battery_6_bar:f07e6:f06de
      scanner:f0129:f337 signal_wifi_off:f0188:f396 tablet:f0214:f422 settings_system_daydream:f0166:f374 5g:f503:ee16
      battery_3_bar:f07e3:f06db vrpano:f029e:f4ac video_file:f03ab:f068c signal_wifi_bad:f0186:f394
      install_mobile:f0339:f061a queue_play_next:f00d1:f2e0 desktop_access_disabled:f69d:efb0
      signal_wifi_connected_no_internet_4:f0187:f395 battery_1_bar:f07e1:f06d9 cell_wifi:f626:ef39 aod:f566:ee79
      signal_cellular_0_bar:f017a:f388 print_disabled:f00bf:f2cd speaker_group:f01b0:f3be security_update:f0140:f34e
      data_array:f02fd:f05de earbuds:f6f0:f003 sd_storage:f013b:f349 keyboard_capslock:f830:f142 reset_tv:f0105:f313
      video_label:f0279:f487 battery_2_bar:f07e2:f06da screenshot_monitor:f0818:f0710 headset_off:f7dc:f0ef
      bluetooth_audio:f5c0:eed3 wifi_lock:f02bc:f4ca keyboard_command_key:f0344:f0625
      security_update_warning:f0141:f34f portable_wifi_off:f00b2:f2c0 sd_card_alert:f0138:f346
      sim_card_alert:f018c:f39a wifi_password:f03bb:f069c screen_lock_portrait:f0132:f340 switch_video:f0203:f411
      network_ping:f06cc:f06a5 home_max:f7f2:f105 surround_sound:f01f8:f406 closed_caption_disabled:f648:ef5b
      web_asset_off:f02b1:f4bf system_security_update_warning:f020a:f418 wifi_tethering_off:f02c1:f4cf
      system_security_update:f0209:f417 edgesensor_high:f6f3:f006 on_device_training:f0810:f0708
      stay_current_landscape:f01d6:f3e4 dock:f6cd:efe0 power_input:f00b5:f2c3 headphones_battery:f7d9:f0ec
      smart_screen:f0199:f3a7 browser_not_supported:f5ed:ef00 sd:f013a:f348 network_locked:f8fd:f20b
      signal_cellular_nodata:f0180:f38e wifi_find:f03ba:f069b stay_primary_landscape:f01d8:f3e6
      signal_cellular_off:f0182:f390 earbuds_battery:f6ef:f002 phonelink_off:f0086:f294
      signal_cellular_null:f0181:f38f mobile_off:f8c5:f1d3 bluetooth_drive:f5c3:eed6 media_bluetooth_on:f8ae:f1bc
      home_mini:f7f3:f106 keyboard_control_key:f0345:f0626 video_stable:f027c:f48a edgesensor_low:f6f4:f007
      tv_off:f025c:f46a developer_board_off:f6a1:efb4 usb_off:f026c:f47a screen_lock_rotation:f0133:f341
      screen_lock_landscape:f0131:f33f screen_rotation_alt:f0817:f070f videogame_asset_off:f027f:f48d
      signal_cellular_no_sim:f017f:f38d wifi_channel:f03b9:f069a video_chat:f0898:f08b6 mic_external_off:f8b9:f1c7
      media_bluetooth_off:f8ad:f1bb keyboard_option_key:f034a:f062b devices_fold:f07f3:f06eb
    `),
  },
  {
    id: "nature",
    label: "Nature & Weather",
    iconName: "wb_sunny",
    icons: toIcons(`
      light_mode:f852:f162 pets:f0077:f285 bolt:f5ca:eedd dark_mode:f68c:ef9f water_drop:f03b4:f0695 cloud:f650:ef62
      bug_report:f5f1:ef04 spa:f01ad:f3bb wb_sunny:f02ae:f4bc flash_on:f76d:f080 ac_unit:f516:ee29
      nightlight_round:f0006:f215 park:f004e:f25c air:f542:ee55 local_florist:f86c:f17b grass:f7be:f0d1
      cloud_queue:f64f:ef63 nightlight:f0007:f214 beach_access:f5b3:eec6 yard:f02cc:f4da water:f02a6:f4b4
      emoji_nature:f70a:f01d waves:f02a8:f4b6 nights_stay:f0008:f216 eco:f6f2:f005 window:f02c3:f4d1
      filter_drama:f758:f06b forest:f0322:f0603 cruelty_free:f02f3:f05d4 wb_incandescent:f02ab:f4b9
      wb_cloudy:f02aa:f4b8 brightness_4:f5e4:eef7 brightness_1:f5e1:eef4 brightness_6:f5e6:eef9 brightness_5:f5e5:eef8
      waterfall_chart:f02a7:f4b5 hive:f0330:f0611 energy_savings_leaf:f07f8:f06f0 pest_control:f0076:f283
      brightness_7:f5e7:eefa nature:f8f3:f200 solar_power:f081e:f0716 brightness_high:f5e9:eefc
      thunderstorm:f0823:f071b wb_twilight:f02af:f4bd brightness_medium:f5eb:eefe brightness_low:f5ea:eefd
      water_damage:f02a5:f4b3 umbrella:f025f:f46d brightness_3:f5e3:eef6 wind_power:f0832:f072a filter_hdr:f75a:f06d
      brightness_2:f5e2:eef5 brightness_auto:f5e8:eefb cyclone:f07ef:f06e7 wb_iridescent:f02ac:f4ba
      pest_control_rodent:f0075:f284 flood:f07fb:f06f3 deblur:f0301:f05e2 tsunami:f0827:f071f wb_shade:f02ad:f4bb
      severe_cold:f081a:f0712 tornado:f0824:f071c landslide:f07fe:f06f6 volcano:f082b:f0723 wb_auto:f02a9:f4b7
    `),
  },
  {
    id: "people",
    label: "People & Social",
    iconName: "groups",
    icons: toIcons(`
      account_circle:f522:ee35 person:f0071:f27b favorite:f738:f04b favorite_border:f737:f04a groups:f7c8:f0db
      face:f72f:f040 manage_accounts:f89e:f1ac thumb_up:f0232:f440 people:f005e:f26c person_outline:f006c:f27a
      person_add:f006a:f278 group:f7c6:f0d9 account_box:f521:ee34 account_tree:f523:ee36 people_alt:f005c:f26a
      supervisor_account:f01f4:f402 group_add:f7c5:f0d8 thumb_up_off_alt:f0231:f43f thumb_up_alt:f0230:f43e
      sentiment_very_satisfied:f0152:f360 person_search:f0072:f280 pan_tool:f0042:f250
      supervised_user_circle:f01f3:f401 sentiment_satisfied_alt:f014f:f35d person_add_alt:f0068:f276
      sentiment_satisfied:f0150:f35e emoji_objects:f70b:f01e thumb_down:f022f:f43d contacts:f66b:ef7e
      sentiment_dissatisfied:f014d:f35b sentiment_very_dissatisfied:f0151:f35f group_work:f7c7:f0da
      emoji_people:f70c:f01f person_remove:f0070:f27f local_police:f87b:f18a recommend:f00e4:f2f2
      people_outline:f005d:f26b mood:f8d7:f1e5 family_restroom:f733:f046 person_off:f006b:f279
      person_add_alt_1:f0067:f275 thumbs_up_down:f0233:f441 thumb_down_off_alt:f022e:f43c back_hand:f02df:f05c0
      connect_without_contact:f663:ef76 sentiment_neutral:f014e:f35c wc:f02b0:f4be thumb_down_alt:f022d:f43b
      waving_hand:f03b5:f0696 no_accounts:f0009:f217 front_hand:f0328:f0609 diversity_3:f0883:f08a1 mood_bad:f8d6:f1e4
      switch_account:f01ff:f40d man:f034f:f0630 diversity_1:f0881:f089f escalator_warning:f715:f028
      reduce_capacity:f00e8:f2f6 pan_tool_alt:f035b:f063c nature_people:f8f2:f201 woman:f03bd:f069e
      co_present:f02ea:f05cb elderly:f6fd:f010 attribution:f592:eea5 follow_the_signs:f781:f094
      social_distance:f01a6:f3b4 groups_2:f088a:f08a8 diversity_2:f0882:f08a0 group_remove:f032d:f060e boy:f02e2:f05c3
      groups_3:f088b:f08a9 person_remove_alt_1:f006f:f27e group_off:f032c:f060d face_6:f0888:f08a6 face_3:f0885:f08a3
      girl:f032b:f060c do_not_touch:f6cc:efdf person_add_disabled:f0069:f277 person_2:f0890:f08ae
      elderly_woman:f0312:f05f3 broadcast_on_personal:f07ea:f06e2
    `),
  },
  {
    id: "chat",
    label: "Chat & Alerts",
    iconName: "chat",
    icons: toIcons(`
      info:f816:f128 notifications:f002a:f237 call:f608:ef1a warning:f02a1:f4af phone:f0083:f290
      question_answer:f00cf:f2dd error:f713:f026 support_agent:f01f5:f403 error_outline:f712:f025
      report_problem:f0101:f310 chat:f631:ef44 contact_support:f669:ef7c warning_amber:f02a0:f4ae campaign:f614:ef27
      notifications_active:f0026:f234 priority_high:f00c1:f2cf chat_bubble_outline:f62f:ef42
      tips_and_updates:f03a0:f0681 feedback:f73c:f04f notifications_none:f0027:f235 forum:f79d:f0b0
      chat_bubble:f630:ef43 emoji_emotions:f706:f019 question_mark:f036b:f064c textsms:f0227:f435 report:f0102:f30f
      translate:f0250:f45e quiz:f00d4:f2e2 record_voice_over:f00e5:f2f3 message:f8b8:f1c6 event_note:f71b:f02e
      comment:f65b:ef6e announcement:f565:ee78 support:f01f6:f404 sms:f019f:f3ad notification_important:f0025:f233
      import_contacts:f810:f123 contact_phone:f668:ef7b live_help:f85f:f16e circle_notifications:f63f:ef52
      rate_review:f00dc:f2ea perm_phone_msg:f0065:f273 speaker_notes:f01b2:f3c0 reviews:f010c:f31a
      g_translate:f7a9:f0bc insert_emoticon:f81c:f12e report_gmailerrorred:f00ff:f30d do_not_disturb_on:f6c8:efdb
      mode_comment:f8c8:f1d6 call_end:f602:ef15 phone_in_talk:f007e:f28c notifications_off:f0028:f236
      add_comment:f52e:ee41 do_not_disturb:f6ca:efdd assistant:f58b:ee9d mark_chat_unread:f8a6:f1b4
      insert_comment:f81a:f12c maps_ugc:f8a2:f1b0 notification_add:f0024:f232 add_alert:f528:ee3b try:f0256:f464
      add_reaction:f535:ee49 unsubscribe:f0265:f473 phone_callback:f007a:f288 mark_chat_read:f8a5:f1b3
      sms_failed:f019e:f3ac quickreply:f00d3:f2e1 comment_bank:f65a:ef6d add_ic_call:f52f:ee42
      phone_forwarded:f007d:f28b ring_volume:f010e:f31c speaker_notes_off:f01b1:f3bf voice_chat:f0294:f4a2
      do_not_disturb_alt:f6c6:efd9 notifications_paused:f0029:f238 call_to_action:f60a:ef1d voicemail:f0296:f4a4
      voice_over_off:f0295:f4a3 wifi_calling_3:f02ba:f4c8 phone_missed:f0081:f28f interpreter_mode:f033b:f061c
      mark_unread_chat_alt:f0350:f0631 spatial_audio_off:f0820:f0718 speaker_phone:f01b3:f3c2 report_off:f0100:f30e
      mms:f8c3:f1d1 comments_disabled:f02eb:f05cc dialer_sip:f6a9:efbc do_not_disturb_on_total_silence:f6c9:efdc
      wifi_calling:f02bb:f4c9 phone_paused:f0082:f291 do_not_disturb_off:f6c7:efda phone_locked:f0080:f28e
      spatial_audio:f0821:f0719 missed_video_call:f8c2:f1d0 rsvp:f011a:f328 phone_bluetooth_speaker:f0079:f287
    `),
  },
  {
    id: "arrows",
    label: "Arrows & Controls",
    iconName: "swap_vert",
    icons: toIcons(`
      search:f013d:f34b done:f6d4:efe7 close:f647:ef5a delete:f697:efaa menu:f8b6:f1c4 expand_more:f720:f033
      add:f537:ee47 visibility:f0293:f4a1 logout:f88b:f199 arrow_back:f572:ee85 chevron_right:f63b:ef4e
      cancel:f616:ef28 arrow_forward_ios:f579:ee8c arrow_back_ios:f571:ee84 arrow_drop_down:f577:ee8a
      play_arrow:f00a0:f2ae more_vert:f8dc:f1ea add_circle_outline:f52c:ee3f filter_alt:f755:f068
      visibility_off:f0292:f4a0 add_circle:f52d:ee40 login:f88a:f198 arrow_forward:f57a:ee8d check_box:f633:ef46
      chevron_left:f63a:ef4d share:f016a:f378 highlight_off:f7eb:f0fe navigate_next:f8f5:f203 check:f636:ef49
      expand_less:f71f:f032 clear:f645:ef58 open_in_new:f0034:f242 check_box_outline_blank:f632:ef45
      more_horiz:f8d9:f1e7 refresh:f00e9:f2f7 trending_up:f0254:f462 delete_outline:f696:efa9 save:f0126:f334
      download:f6df:eff2 remove:f00f1:f2fe play_circle_filled:f00a1:f2af apps:f56d:ee80 arrow_right_alt:f57c:ee8f
      filter_list:f75b:f06e autorenew:f59e:eeb1 keyboard_arrow_down:f82b:f13d delete_forever:f695:efa8
      play_circle:f00a3:f2b1 arrow_upward:f57e:ee91 grid_view:f7c4:f0d7 east:f6f1:f004 pause:f0056:f263
      done_all:f6d2:efe5 restart_alt:f0106:f314 remove_circle_outline:f00eb:f2f9 arrow_back_ios_new:f570:ee83
      toggle_on:f0241:f44f sort:f01a8:f3b6 arrow_downward:f575:ee88 arrow_right:f57d:ee90 reorder:f00f3:f301
      sync:f0207:f414 play_circle_outline:f00a2:f2b0 reply:f00fe:f30c launch:f845:f155 touch_app:f0245:f453
      add_box:f529:ee3c drag_indicator:f6e3:eff6 menu_open:f8b5:f1c3 zoom_in:f02ce:f4dc remove_circle:f00ec:f2fa
      block:f5be:eed1 open_in_full:f0032:f240 preview:f00bc:f2ca done_outline:f6d3:efe6 exit_to_app:f71e:f031
      undo:f0261:f46f navigate_before:f8f4:f202 fullscreen:f7a6:f0b9 keyboard_arrow_right:f82d:f13f
      arrow_drop_up:f578:ee8b swap_horiz:f01fa:f408 unfold_more:f0263:f471 replay:f00fc:f30a sync_alt:f0204:f412
      remove_red_eye:f00f0:f2ff skip_next:f0192:f3a0 double_arrow:f6db:efee cached:f5fb:ef0e toggle_off:f0240:f44e
      stop:f01dc:f3ea minimize:f8c0:f1ce ios_share:f826:f138 backspace:f5a2:eeb5 drag_handle:f6e2:eff5
      get_app:f7af:f0c2 add_task:f539:ee4c west:f02b5:f4c3 trending_flat:f0253:f461 upload:f026b:f479
      swap_vert:f01fc:f40a skip_previous:f0193:f3a1 save_alt:f0125:f333 arrow_circle_right:f02dc:f05bd
      close_fullscreen:f646:ef59 restore:f010b:f318 expand_circle_down:f0315:f05f6 keyboard_backspace:f82f:f141
      keyboard_arrow_up:f82e:f140 keyboard_double_arrow_right:f0348:f0629 compare_arrows:f65d:ef70
      change_circle:f62c:ef3f keyboard_return:f832:f145 arrow_left:f57b:ee8e disabled_by_default:f6bf:efd2
      loop:f893:f1a1 south:f01ab:f3b9 keyboard_arrow_left:f82c:f13e arrow_circle_up:f574:ee87 input:f817:f129
      import_export:f811:f124 fast_forward:f734:f047 forward_to_inbox:f7a2:f0b5 redo:f00e7:f2f5 north_east:f0019:f227
      forward:f7a1:f0b4 north:f001a:f228 zoom_out:f02d0:f4de first_page:f765:f078 open_with:f0035:f243
      control_point:f672:ef85 arrow_circle_down:f573:ee86 indeterminate_check_box:f814:f127 fullscreen_exit:f7a5:f0b8
      pageview:f003f:f24d pause_circle:f0054:f262 stop_circle:f01db:f3e9 trending_down:f0252:f460
      zoom_out_map:f02cf:f4dd repeat:f00f7:f305 arrow_circle_left:f02db:f05bc arrow_drop_down_circle:f576:ee89
      last_page:f844:f154 swipe:f01fe:f40c settings_backup_restore:f0156:f364 expand:f721:f034
      keyboard_double_arrow_left:f0347:f0628 downloading:f6e0:eff3 not_interested:f001d:f22b unfold_less:f0262:f470
      shuffle:f0177:f385 delete_sweep:f698:efab read_more:f00df:f2ed maximize:f8ac:f1ba
      subdirectory_arrow_right:f01ea:f3f8 keyboard_double_arrow_down:f0346:f0627 sort_by_alpha:f01a7:f3b5
      clear_all:f644:ef57 directions:f6b7:efc8 open_in_browser:f0031:f23f fast_rewind:f735:f048 grid_on:f7c3:f0d6
      rotate_right:f0115:f323 filter_alt_off:f0319:f05fa add_link:f530:ee43 more:f8da:f1e8 search_off:f013c:f34a
      alt_route:f55e:ee71 hide_source:f7e8:f0fb not_started:f001f:f22d keyboard_double_arrow_up:f0349:f062a
      saved_search:f0127:f335 sync_problem:f0206:f415 linear_scale:f858:f167 pause_circle_outline:f0053:f261
      moving:f8e8:f1f6 pause_circle_filled:f0052:f260 swap_horizontal_circle:f01fb:f409 cancel_presentation:f615:ef29
      reply_all:f00fd:f30b select_all:f0143:f351 height:f7e2:f0f5 call_made:f603:ef16 next_plan:f0001:f20f
      do_disturb_on:f6c4:efd7 restore_from_trash:f0109:f317 rotate_left:f0114:f322 low_priority:f895:f1a3
      save_as:f0379:f065a tab:f020d:f41b replay_circle_filled:f00fb:f309 call_split:f609:ef1c remove_done:f00ed:f2fb
      forward_10:f79e:f0b1 transfer_within_a_station:f024c:f45a find_replace:f761:f074 replay_10:f00f8:f306
      south_east:f01aa:f3b8 add_moderator:f533:ee46 multiple_stop:f8eb:f1f9 disabled_visible:f0308:f05e9
      play_for_work:f00a5:f2b3 subdirectory_arrow_left:f01e9:f3f7 outbound:f0038:f246 do_disturb:f6c5:efd8
      flip_camera_android:f774:f087 flip:f776:f089 cancel_schedule_send:f617:ef2a north_west:f001b:f229
      swap_vertical_circle:f01fd:f40b switch_left:f0201:f40f output:f035a:f063b flip_camera_ios:f775:f088
      arrow_outward:f087d:f089b call_received:f607:ef1b merge_type:f8b7:f1c5 zoom_in_map:f03c1:f06a2
      south_west:f01ac:f3ba control_camera:f670:ef83 flip_to_front:f778:f08b filter_list_off:f031a:f05fb
      control_point_duplicate:f671:ef84 switch_right:f0202:f410 move_up:f0357:f0638 do_disturb_alt:f6c2:efd5
      next_week:f0002:f210 transform:f024d:f45b repeat_one:f00f6:f304 remove_moderator:f00ef:f2fd
      swap_calls:f01f9:f407 swipe_left:f038d:f066e sync_disabled:f0205:f413 merge:f0352:f0633
      rotate_90_degrees_ccw:f0113:f321 play_lesson:f00a6:f2b4 straight:f0389:f066a move_down:f0356:f0637
      repeat_on:f00f4:f302 replay_30:f00f9:f307 swipe_right:f038f:f0670 swipe_up:f0391:f0672 hide_image:f7e7:f0fa
      call_merge:f604:ef17 flip_to_back:f777:f08a open_in_new_off:f0033:f241 shuffle_on:f0176:f384
      forward_30:f79f:f0b2 tab_unselected:f020e:f41c replay_5:f00fa:f308 call_missed_outgoing:f605:ef18
      swipe_down:f038b:f066c rotate_90_degrees_cw:f0374:f0655 forward_5:f7a0:f0b3 stop_screen_share:f01dd:f3eb
      pinch:f0363:f0644 swipe_vertical:f0392:f0673 call_missed:f606:ef19 pause_presentation:f0055:f264
      turn_right:f03a3:f0684 sync_lock:f0396:f0677 deselect:f0305:f05e6 swipe_right_alt:f038e:f066f
      fork_right:f0324:f0605 do_not_step:f6cb:efde repeat_one_on:f00f5:f303 unfold_more_double:f0897:f08b5
      turn_left:f03a2:f0683 u_turn_left:f03a8:f0689 grid_off:f7c2:f0d5 play_disabled:f00a4:f2b2
      swipe_down_alt:f038a:f066b do_disturb_off:f6c3:efd6 swipe_left_alt:f038c:f066d swipe_up_alt:f0390:f0671
      u_turn_right:f03a9:f068a unfold_less_double:f0896:f08b4 fork_left:f0323:f0604 turn_sharp_right:f03a5:f0686
      roundabout_right:f0376:f0657 turn_slight_right:f03a7:f0688 turn_slight_left:f03a6:f0687
      roundabout_left:f0375:f0656 turn_sharp_left:f03a4:f0685 ramp_left:f036d:f064e ramp_right:f036e:f064f
    `),
  },
  {
    id: "shapes",
    label: "Shapes & Badges",
    iconName: "hexagon",
    icons: toIcons(`
      check_circle:f635:ef48 verified:f026e:f47c star:f01d4:f3e0 check_circle_outline:f634:ef47
      verified_user:f026f:f47d radio_button_unchecked:f00d8:f2e6 star_rate:f01d3:f3e2 radio_button_checked:f00d7:f2e5
      circle:f640:ef53 grade:f7b9:f0cc room:f0111:f31e category:f624:ef37 star_border:f01cf:f3dc bookmark:f5d1:eee3
      bookmark_border:f5cf:eee2 flag:f768:f07b push_pin:f00c9:f2d7 local_fire_department:f86b:f17a
      star_outline:f01d1:f3df label:f83d:f14d stars:f01d5:f3e3 fiber_manual_record:f741:f054
      workspace_premium:f03c0:f06a1 extension:f72c:f03f new_releases:f0000:f20e loyalty:f896:f1a4 tag:f0216:f424
      bookmarks:f5d2:eee5 looks_one:f890:f19e copyright:f674:ef87 star_half:f01d0:f3de whatshot:f02b6:f4c4
      style:f01e8:f3f6 label_important:f83a:f14b outlined_flag:f003c:f24a adjust:f53f:ee52 percent:f035e:f063f
      change_history:f62d:ef40 miscellaneous_services:f8c1:f1cf diamond:f0306:f05e7 donut_large:f6d5:efe8
      audiotrack:f593:eea6 bookmark_add:f5cd:eee0 all_inclusive:f55c:ee6f opacity:f0030:f23e invert_colors:f825:f137
      crop_free:f684:ef97 tour:f0246:f454 start:f0388:f0669 panorama_fish_eye:f0043:f251 beenhere:f5b9:eecc
      looks_two:f892:f1a0 bookmark_added:f5ce:eee1 crop_square:f68a:ef9d star_purple500:f01d2:f3e1
      dynamic_feed:f6ec:efff lens:f84d:f15d donut_small:f6d6:efe9 interests:f033a:f061b looks_3:f88c:f19a
      fiber_new:f742:f055 flaky:f769:f07c catching_pokemon:f623:ef36 filter_vintage:f75f:f072 av_timer:f59f:eeb2
      token:f03a1:f0682 center_focus_strong:f627:ef3a room_preferences:f0110:f31f blur_on:f5c9:eedc
      star_border_purple500:f01ce:f3dd square:f0385:f0666 density_medium:f0303:f05e4 flare:f76a:f07d
      font_download:f783:f096 compress:f660:ef73 123:e340:f05b0 emoji_symbols:f70d:f020 new_label:f8ff:f20d
      gesture:f7ae:f0c1 upcoming:f0266:f474 troubleshoot:f0826:f071e grain:f7bc:f0cf plus_one:f00ab:f2b9
      details:f6a0:efb3 present_to_all:f00bb:f2c9 flag_circle:f031c:f05fd batch_prediction:f5aa:eebd
      numbers:f0359:f063a looks_4:f88d:f19b polymer:f00b0:f2be bookmark_remove:f5d0:eee4 center_focus_weak:f628:ef3b
      crop_din:f683:ef96 incomplete_circle:f0336:f0617 texture:f0228:f436 contrast:f02f1:f05d2
      lightbulb_circle:f07ff:f06f7 join_full:f033d:f061e co2:f02e9:f05ca abc:e4c4:f05b1 looks_5:f88e:f19c
      hexagon:f032f:f0610 strikethrough_s:f01e6:f3f4 data_saver_off:f68f:efa2 rectangle:f036f:f0650
      join_inner:f033e:f061f storm:f01e2:f3f0 gradient:f7ba:f0cd grid_4x4:f7c0:f0d3 data_saver_on:f690:efa3
      polyline:f0368:f0649 exposure_plus_1:f727:f03b density_small:f0304:f05e5 exposure:f729:f03a all_out:f55d:ee70
      score:f0130:f33e looks_6:f88f:f19d looks:f891:f19f label_off:f83b:f14c blur_circular:f5c6:eed9
      rounded_corner:f0116:f324 spoke:f0383:f0664 tty:f0257:f465 tonality:f0243:f451 exposure_zero:f72a:f03d
      join_left:f033f:f0620 extension_off:f72b:f03e scoreboard:f06ce:f06a7 grid_3x3:f7bf:f0d2 burst_mode:f5f5:ef08
      join_right:f0340:f0621 fiber_smart_record:f744:f057 pentagon:f035d:f063e disc_full:f6c0:efd3
      invert_colors_off:f824:f136 phishing:f035f:f0640 blur_linear:f5c7:eeda nearby_error:f8f9:f207
      no_meeting_room:f0013:f221 exposure_plus_2:f728:f03c spatial_tracking:f0822:f071a exposure_neg_1:f725:f038
      density_large:f0302:f05e3 no_sim:f0015:f223 adf_scanner:f02d2:f05b3 blur_off:f5c8:eedb
      grid_goldenratio:f7c1:f0d4 fiber_pin:f743:f056 no_cell:f000b:f219 shape_line:f0895:f08b3 width_full:f082d:f0725
      transcribe:f0825:f071d fiber_dvr:f740:f053 width_normal:f082e:f0726 exposure_neg_2:f726:f039 no_flash:f000f:f21d
      width_wide:f082f:f0727 emergency_recording:f07f6:f06ee nearby_off:f8fa:f208 fluorescent:f0889:f08a7
    `),
  },
];

export const ICON_LIBRARY_TOTAL = ICON_CATEGORIES.reduce(
  (sum, category) => sum + category.icons.length,
  0,
);
